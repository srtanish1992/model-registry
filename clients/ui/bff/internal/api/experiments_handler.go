package api

import (
	"errors"
	"github.com/julienschmidt/httprouter"
	"github.com/kubeflow/model-registry/pkg/openapi"
	"github.com/kubeflow/model-registry/ui/bff/internal/constants"
	"github.com/kubeflow/model-registry/ui/bff/internal/integrations/mrserver"
	"net/http"
)

type ExperimentListEnvelope Envelope[*openapi.ExperimentList, None]

func (app *App) GetAllExperimentsHandler(w http.ResponseWriter, r *http.Request, _ httprouter.Params) {
	client, ok := r.Context().Value(constants.ModelRegistryHttpClientKey).(mrserver.HTTPClientInterface)
	if !ok {
		app.serverErrorResponse(w, r, errors.New("REST client not found"))
		return
	}

	experimentList, err := app.repositories.ModelRegistryClient.GetAllExperiments(client, r.URL.Query())
	if err != nil {
		app.serverErrorResponse(w, r, err)
		return
	}

	experimentRes := ExperimentListEnvelope{
		Data: experimentList,
	}

	err = app.WriteJSON(w, http.StatusOK, experimentRes, nil)
	if err != nil {
		app.serverErrorResponse(w, r, err)
	}
}
