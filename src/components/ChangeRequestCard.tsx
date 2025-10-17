import { ChangeRequest } from "@/types/flagsmith";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, Flag, Building2, FolderKanban, Globe } from "lucide-react";
import { useFlag } from "@/hooks/useFlagsmith";

interface ChangeRequestCardProps {
  changeRequest: ChangeRequest;
  style?: React.CSSProperties;
}

export const ChangeRequestCard = ({ changeRequest, style }: ChangeRequestCardProps) => {
  const hasVipTreatment = useFlag('vip_card_treatment');
  const hasSwipeHint = useFlag('uppercase_swipe_hint');
  const formattedDate = new Date(changeRequest.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Card 
      className={`
        relative w-full max-w-md h-[600px] p-8 
        bg-gradient-card border-border/50
        shadow-card
        ${hasVipTreatment ? 'shadow-glow border-primary/50 ring-2 ring-primary/20' : ''}
        transition-all duration-300
      `}
      style={style}
    >
      {hasVipTreatment && (
        <div className="absolute -top-3 -right-3 bg-gradient-primary rounded-full px-4 py-2 shadow-lg">
          <span className="text-sm font-bold">⭐ VIP</span>
        </div>
      )}

      <div className="flex flex-col h-full">
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-2 text-foreground">
              {changeRequest.title}
            </h2>
            <p className="text-muted-foreground line-clamp-3">
              {changeRequest.description || 'No description provided'}
            </p>
          </div>

          <div className="space-y-3">
            {changeRequest._metadata && (
              <>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="w-4 h-4" />
                  <span>{changeRequest._metadata.organizationName}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FolderKanban className="w-4 h-4" />
                  <span>{changeRequest._metadata.projectName}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4" />
                  <span>{changeRequest._metadata.environmentName}</span>
                </div>
              </>
            )}

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <User className="w-4 h-4" />
              <span>
                {changeRequest.user.first_name} {changeRequest.user.last_name}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{formattedDate}</span>
            </div>

            {changeRequest.feature_states && changeRequest.feature_states.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Flag className="w-4 h-4" />
                  <span>Features affected:</span>
                </div>
                <div className="flex flex-wrap gap-2 ml-6">
                  {changeRequest.feature_states.map((fs, idx) => (
                    <Badge 
                      key={idx} 
                      variant={fs.enabled ? "default" : "secondary"}
                      className={hasVipTreatment ? 'bg-gradient-primary' : ''}
                    >
                      {fs.feature.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-border/50">
            {hasSwipeHint ? (
            <p className="text-xs text-center font-bold uppercase">
              SWIPE OR USE BUTTONS BELOW
            </p>
            ) : (
            <p className="text-xs text-muted-foreground text-center">
              Swipe or use buttons below
            </p>
            )}
        </div>
      </div>
    </Card>
  );
};
