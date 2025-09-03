package repositories

import (
	"github.com/kubeflow/model-registry/pkg/openapi"
	"github.com/kubeflow/model-registry/ui/bff/internal/integrations/mrserver"
	"log/slog"
	"net/url"
)

type ExperimentInterface interface {
	GetAllExperiments(client mrserver.HTTPClientInterface, queryParams url.Values) (*openapi.ExperimentList, error)
}

type ModelRegistryClientInterface interface {
	RegisteredModelInterface
	ModelVersionInterface
	ArtifactInterface
	ModelArtifactInterface
	ExperimentInterface
}

type ModelRegistryClient struct {
	logger *slog.Logger
	RegisteredModel
	ModelVersion
	Artifact
	ModelArtifact
	Experiment
}

func NewModelRegistryClient(logger *slog.Logger) (ModelRegistryClientInterface, error) {
	return &ModelRegistryClient{logger: logger}, nil
}
