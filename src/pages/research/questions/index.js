import React from 'react';
import { ResearchLayout, ResearchHero, StudyCard } from '../../../components/Research';
import { researchStudies } from '../../../data/research';

export default function ResearchQuestions() {
  return <ResearchLayout title="Research Questions" description="Registered scientific investigations and proposals." active="/research/questions">
    <ResearchHero title="Research Questions"><p>Each investigation has a defined objective, research questions, planned methodology and traceable engineering dependencies. Proposals are not completed research.</p></ResearchHero>
    <div className="researchGrid">{researchStudies.map(study => <StudyCard key={study.id} study={study}/>)}</div>
  </ResearchLayout>;
}
