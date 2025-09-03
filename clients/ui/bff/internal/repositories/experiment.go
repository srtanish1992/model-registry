package repositories

import (
	"encoding/json"
	"fmt"
	"net/url"

	"github.com/kubeflow/model-registry/pkg/openapi"
	"github.com/kubeflow/model-registry/ui/bff/internal/integrations/mrserver"
)

type Experiment struct{}

func (e Experiment) GetAllExperiments(client mrserver.HTTPClientInterface, queryParams url.Values) (*openapi.ExperimentList, error) {
	path := "/experiments"

	if len(queryParams) > 0 {
		path += "?" + queryParams.Encode()
	}

	responseBytes, err := client.GET(path)
	if err != nil {
		return nil, fmt.Errorf("failed to get experiments: %w", err)
	}

	var experimentList openapi.ExperimentList
	err = json.Unmarshal(responseBytes, &experimentList)
	if err != nil {
		return nil, fmt.Errorf("failed to unmarshal experiment list: %w", err)
	}

	return &experimentList, nil
}
