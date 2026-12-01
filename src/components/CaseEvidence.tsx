import { useId } from "react";
import { Plus } from "lucide-react";
import "@/styles/record-studies.css";

type EvidenceStory = { label: string; title: string; description: string; benefits: string[] };

export function CaseEvidence({ stories, image, resultHeading = "Key Benefits:" }: {
  stories: EvidenceStory[];
  image: string;
  resultHeading?: string;
}) {
  const group = useId();
  return <div className="record-evidence">
    <div className="record-evidence-print">
      <img src={image} alt="" loading="lazy" decoding="async" width="960" height="720"/>
    </div>
    <div className="record-evidence-index">
      {stories.map((story, index) => <details key={story.title} name={group} open={index === 0} className="record-evidence-item">
        <summary>
          <span className="record-evidence-label">{story.label}</span>
          <h3>{story.title}</h3>
          <Plus className="record-evidence-toggle" size={20} strokeWidth={1.5} aria-hidden="true"/>
        </summary>
        <div className="record-evidence-copy">
          <p>{story.description}</p>
          <strong>{resultHeading}</strong>
          <ul>{story.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
        </div>
      </details>)}
    </div>
  </div>;
}
