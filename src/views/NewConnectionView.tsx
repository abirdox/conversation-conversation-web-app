import React from 'react';
import NewConnectionFeature from '../features/new-connection/NewConnectionFeature';

interface NewConnectionViewProps {
}

const NewConnectionView: React.FC<NewConnectionViewProps> = ({ }) => {

  return (
    <>
      <NewConnectionFeature />
    </>
  );
};

export default NewConnectionView;