import React from 'react';
import { Td, Tr } from '@patternfly/react-table';
import { Label } from '@patternfly/react-core';
import { Experiment } from '~/app/types';

interface ExperimentTableRowProps {
  experiment: Experiment;
}

const ExperimentTableRow: React.FC<ExperimentTableRowProps> = ({ experiment }) => {
  // Format timestamp for display
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(parseInt(timestamp) * 1000); // Convert from seconds to milliseconds
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  // Get favorite status from custom properties
  const isFavorite =
    experiment.customProperties?.isFavorite?.string_value === 'true' ||
    (experiment.customProperties?.isFavorite as any)?.bool_value === true;

  return (
    <Tr>
      <Td dataLabel="Name">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {experiment.name}
          {isFavorite && <Label color="yellow">Favorite</Label>}
        </div>
      </Td>
      <Td dataLabel="Description">{experiment.description || 'No description'}</Td>
      <Td dataLabel="Created">{formatTimestamp(experiment.createTimeSinceEpoch)}</Td>
      <Td dataLabel="Updated">{formatTimestamp(experiment.lastUpdateTimeSinceEpoch)}</Td>
    </Tr>
  );
};

export default ExperimentTableRow;
