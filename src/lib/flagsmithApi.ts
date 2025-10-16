import { ChangeRequest } from '@/types/flagsmith';
import { storage } from './storage';

const FLAGSMITH_API_BASE = 'https://api.flagsmith.com/api/v1';

interface FlagsmithApiOptions {
  adminApiKey?: string;
  environmentKey?: string;
}

/**
 * Get the appropriate headers for Flagsmith API requests
 */
const getHeaders = (options: FlagsmithApiOptions = {}) => {
  const { adminApiKey, environmentKey } = options;
  const key = adminApiKey || storage.getAdminApiKey();

  if (!key) {
    throw new Error('Admin API key is required for this operation');
  }

  console.log(key)

  return {
    'Content-Type': 'application/json',
    'Authorization': key,
    ...(environmentKey && { 'X-Environment-Key': environmentKey }),
  };
};

/**
 * Fetch all organizations
 */
const fetchOrganizations = async (options: FlagsmithApiOptions = {}): Promise<any[]> => {
  const response = await fetch(`${FLAGSMITH_API_BASE}/organisations/`, {
    headers: getHeaders(options),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch organizations: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results || data || [];
};

/**
 * Fetch all projects for an organization
 */
const fetchProjects = async (
  orgId: string,
  options: FlagsmithApiOptions = {}
): Promise<any[]> => {
  const response = await fetch(
    `${FLAGSMITH_API_BASE}/organisations/${orgId}/projects/`,
    {
      headers: getHeaders(options),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch projects for org ${orgId}: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results || data || [];
};

/**
 * Fetch all environments for a project
 */
const fetchEnvironments = async (
  projectId: string,
  options: FlagsmithApiOptions = {}
): Promise<any[]> => {
  const response = await fetch(
    `${FLAGSMITH_API_BASE}/projects/${projectId}/environments/`,
    {
      headers: getHeaders(options),
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch environments for project ${projectId}: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results || data || [];
};

/**
 * Fetch change requests for a specific environment using its API key
 */
const fetchEnvironmentChangeRequests = async (
  environmentApiKey: string,
  options: FlagsmithApiOptions = {}
): Promise<ChangeRequest[]> => {
  const response = await fetch(
    `${FLAGSMITH_API_BASE}/environments/${environmentApiKey}/list-change-requests/`,
    {
      headers: {
        'X-Environment-Key': environmentApiKey,
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch change requests for environment: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results || data || [];
};

/**
 * Fetch all change requests across all organizations, projects, and environments
 */
export const fetchChangeRequests = async (
  options: FlagsmithApiOptions = {}
): Promise<ChangeRequest[]> => {
  const adminKey = options.adminApiKey || storage.getAdminApiKey();

  if (!adminKey) {
    throw new Error('Admin API key is required to fetch change requests');
  }

  try {
    console.log('Fetching organizations...');
    const organizations = await fetchOrganizations(options);
    console.log(`Found ${organizations.length} organizations`);

    const allChangeRequests: ChangeRequest[] = [];

    for (const org of organizations) {
      console.log(`Fetching projects for organization: ${org.name} (${org.id})`);
      const projects = await fetchProjects(org.id, options);
      console.log(`Found ${projects.length} projects in ${org.name}`);

      for (const project of projects) {
        console.log(`Fetching environments for project: ${project.name} (${project.id})`);
        const environments = await fetchEnvironments(project.id, options);
        console.log(`Found ${environments.length} environments in ${project.name}`);

        for (const environment of environments) {
          console.log(`Fetching change requests for environment: ${environment.name} (${environment.api_key})`);

          try {
            const changeRequests = await fetchEnvironmentChangeRequests(environment.api_key, options);
            console.log(`Found ${changeRequests.length} change requests in ${environment.name}`);

            // Add organization, project, and environment metadata to each change request
            const enrichedRequests = changeRequests.map((cr) => ({
              ...cr,
              _metadata: {
                organizationId: org.id,
                organizationName: org.name,
                projectId: project.id,
                projectName: project.name,
                environmentId: environment.id,
                environmentName: environment.name,
                environmentApiKey: environment.api_key,
              },
            }));

            allChangeRequests.push(...enrichedRequests);
          } catch (envError) {
            console.error(`Failed to fetch change requests for environment ${environment.name}:`, envError);
            // Continue with other environments even if one fails
          }
        }
      }
    }

    console.log(`Total change requests found: ${allChangeRequests.length}`);
    return allChangeRequests;
  } catch (error) {
    console.error('Error fetching change requests:', error);
    throw error;
  }
};

/**
 * Approve a change request
 */
export const approveChangeRequest = async (
  changeRequestId: string,
  options: FlagsmithApiOptions = {}
): Promise<void> => {
  const environmentKey = options.environmentKey || storage.getApiKey();

  if (!environmentKey) {
    throw new Error('Environment API key is required');
  }

  try {
    const response = await fetch(
      `${FLAGSMITH_API_BASE}/environments/change-requests/${changeRequestId}/commit/`,
      {
        method: 'POST',
        headers: getHeaders(options),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.detail || `Failed to approve change request: ${response.statusText}`
      );
    }
  } catch (error) {
    console.error('Error approving change request:', error);
    throw error;
  }
};

/**
 * Reject (delete) a change request
 */
export const rejectChangeRequest = async (
  changeRequestId: string,
  options: FlagsmithApiOptions = {}
): Promise<void> => {
  try {
    const response = await fetch(
      `${FLAGSMITH_API_BASE}/environments/change-requests/${changeRequestId}/`,
      {
        method: 'DELETE',
        headers: getHeaders(options),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.detail || `Failed to reject change request: ${response.statusText}`
      );
    }
  } catch (error) {
    console.error('Error rejecting change request:', error);
    throw error;
  }
};

/**
 * Get a specific change request by ID
 */
export const getChangeRequest = async (
  changeRequestId: string,
  options: FlagsmithApiOptions = {}
): Promise<ChangeRequest> => {
  const environmentKey = options.environmentKey || storage.getApiKey();

  if (!environmentKey) {
    throw new Error('Environment API key is required');
  }

  try {
    const response = await fetch(
      `${FLAGSMITH_API_BASE}/environments/change-requests/${changeRequestId}/`,
      {
        headers: {
          'X-Environment-Key': environmentKey,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch change request: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching change request:', error);
    throw error;
  }
};

/**
 * Check if admin API key is configured
 */
export const hasAdminApiKey = (): boolean => {
  const key = storage.getAdminApiKey();
  return !!key && key.length > 0;
};
