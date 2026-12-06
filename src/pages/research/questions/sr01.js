import React from 'react';
import { StudyDetail } from '../../../components/Research';
import { researchStudies } from '../../../data/research';

export default function SR01() {
  return <StudyDetail study={researchStudies.find(study => study.id === 'SR01')}/>;
}
