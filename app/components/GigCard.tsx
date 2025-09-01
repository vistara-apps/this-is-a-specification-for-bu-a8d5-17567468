"use client";

interface GigCardProps {
  gig: {
    id: string;
    title: string;
    description: string;
    payment: number;
    location: string;
    postedBy: string;
    timeAgo: string;
  };
  onApply: (gigId: string) => void;
}

export function GigCard({ gig, onApply }: GigCardProps) {
  return (
    <div className="card mb-4 animate-slide-up">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="headline text-text-primary mb-1">{gig.title}</h3>
          <p className="caption text-text-secondary">{gig.location} • {gig.timeAgo}</p>
        </div>
        <div className="text-primary font-bold text-lg">${gig.payment}</div>
      </div>
      
      <p className="body text-text-primary mb-4">{gig.description}</p>
      
      <div className="flex justify-between items-center">
        <span className="caption text-text-secondary">by {gig.postedBy}</span>
        <button 
          onClick={() => onApply(gig.id)}
          className="btn-primary"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
