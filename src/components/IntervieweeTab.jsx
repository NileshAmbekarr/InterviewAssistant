import { useSelector } from 'react-redux';
import ResumeUpload from './interviewee/ResumeUpload';
import InfoCollection from './interviewee/InfoCollection';
import InterviewChat from './interviewee/InterviewChat';
import InterviewComplete from './interviewee/InterviewComplete';

const IntervieweeTab = () => {
  const { stage } = useSelector(state => state.interview);

  const renderStage = () => {
    switch (stage) {
      case 'upload':
        return <ResumeUpload />;
      case 'info-collection':
        return <InfoCollection />;
      case 'interview':
        return <InterviewChat />;
      case 'completed':
        return <InterviewComplete />;
      default:
        return <ResumeUpload />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {renderStage()}
    </div>
  );
};

export default IntervieweeTab;
