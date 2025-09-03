import React from 'react';
import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateVariant,
  SearchInput,
  Toolbar,
  ToolbarContent,
  ToolbarGroup,
  ToolbarItem,
  Title,
} from '@patternfly/react-core';
import { Table } from '@patternfly/react-table';
import { PlusCircleIcon, CubesIcon } from '@patternfly/react-icons';
import { Experiment } from '~/app/types';
import ExperimentTableRow from './ExperimentTableRow';

interface ExperimentListViewProps {
  experiments: Experiment[];
  refresh: () => void;
}

const ExperimentListView: React.FC<ExperimentListViewProps> = ({ experiments, refresh }) => {
  const [filterText, setFilterText] = React.useState('');

  const filteredExperiments = React.useMemo(() => {
    if (!filterText) return experiments;
    return experiments.filter(
      (experiment) =>
        experiment.name.toLowerCase().includes(filterText.toLowerCase()) ||
        experiment.description?.toLowerCase().includes(filterText.toLowerCase()),
    );
  }, [experiments, filterText]);

  const toolbarContent = (
    <Toolbar>
      <ToolbarContent>
        <ToolbarGroup variant="filter-group">
          <ToolbarItem>
            <SearchInput
              placeholder="Find experiments"
              value={filterText}
              onChange={(_, value) => setFilterText(value)}
              onClear={() => setFilterText('')}
            />
          </ToolbarItem>
        </ToolbarGroup>
        <ToolbarGroup>
          <ToolbarItem>
            <Button variant="primary" icon={<PlusCircleIcon />}>
              Create experiment
            </Button>
          </ToolbarItem>
        </ToolbarGroup>
      </ToolbarContent>
    </Toolbar>
  );

  if (experiments.length === 0) {
    return (
      <>
        {toolbarContent}
        <EmptyState variant={EmptyStateVariant.lg}>
          <CubesIcon />
          <Title headingLevel="h2" size="lg">
            No experiments
          </Title>
          <EmptyStateBody>
            No experiments have been created yet. Create an experiment to track your ML workflows.
          </EmptyStateBody>
          <EmptyStateFooter>
            <EmptyStateActions>
              <Button variant="primary" icon={<PlusCircleIcon />}>
                Create experiment
              </Button>
            </EmptyStateActions>
          </EmptyStateFooter>
        </EmptyState>
      </>
    );
  }

  const columns = ['Name', 'Description', 'Created', 'Updated'];

  return (
    <>
      {toolbarContent}
      <Table aria-label="Experiments table" variant="compact">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredExperiments.map((experiment) => (
            <ExperimentTableRow key={experiment.id} experiment={experiment} />
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default ExperimentListView;
