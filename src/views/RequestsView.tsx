import React from 'react';
import RequestsFeature from '../features/requests/RequestsFeature';

interface RequestsViewProps {
}

const RequestsView: React.FC<RequestsViewProps> = ({ }) => {

  return (
    <>
      <RequestsFeature />
    </>
  );
};

export default RequestsView;