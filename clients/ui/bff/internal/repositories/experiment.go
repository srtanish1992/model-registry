package repositories

import (
	"fmt"
	"net/url"

	"github.com/kubeflow/model-registry/pkg/openapi"
	"github.com/kubeflow/model-registry/ui/bff/internal/integrations/mrserver"
)

type Experiment struct{}

func (e Experiment) GetAllExperiments(client mrserver.HTTPClientInterface, queryParams url.Values) (*openapi.ContextList, error) {
	path := "/api/model_registry/v1alpha3/contexts"
	
	if len(queryParams) > 0 {
		path += "?" + queryParams.Encode()
	}

	var contextList openapi.ContextList
	err := client.GET(path, &contextList)
	if err != nil {
		return nil, fmt.Errorf("failed to get experiments: %w", err)
	}

	return &contextList, nil
}
