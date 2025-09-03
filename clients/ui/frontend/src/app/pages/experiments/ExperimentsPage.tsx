import React from 'react';
import { Stack, StackItem } from '@patternfly/react-core';
import { ProjectObjectType, ApplicationsPage, TitleWithIcon } from 'mod-arch-shared';
import useExperiments from '~/app/hooks/useExperiments';
import ExperimentListView from './components/ExperimentListView';

type ExperimentsPageProps = Omit<
  React.ComponentProps<typeof ApplicationsPage>,
  | 'title'
  | 'description'
  | 'loadError'
  | 'loaded'
  | 'provideChildrenPadding'
  | 'removeChildrenTopPadding'
  | 'headerContent'
  | 'empty'
>;

const ExperimentsPage: React.FC<ExperimentsPageProps> = ({ ...pageProps }) => {
  const [experiments, loaded, loadError, refresh] = useExperiments();

  return (
    <ApplicationsPage
      {...pageProps}
      title={<TitleWithIcon title="Experiments" objectType={ProjectObjectType.registeredModels} />}
      description="View and manage your ML experiments"
      loadError={loadError}
      loaded={loaded}
      empty={experiments.items?.length === 0}
      provideChildrenPadding
      removeChildrenTopPadding
    >
      <Stack hasGutter>
        <StackItem>
          <ExperimentListView experiments={experiments.items || []} refresh={refresh} />
        </StackItem>
      </Stack>
    </ApplicationsPage>
  );
};

export default ExperimentsPage;
