#include <node_api.h>

// Get information from a DataView
napi_value GPUAdapterInfo(napi_env env, napi_callback_info info) {
    napi_value args[1];
    size_t argc = 1;

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    size_t length, offset;
    void* data;
    napi_value arrayBuffer;

    // Retrieve DataView information
    napi_get_dataview_info(
        env, args[0], &length,
        &data, &arrayBuffer, &offset
    );

    // Create a JavaScript number with the DataView length
    napi_value result;
    napi_create_double(env, (double)length, &result);

    return result;
}

// Register the native module
NAPI_MODULE(NODE_GYP_MODULE_NAME, GPUAdapterInfo)