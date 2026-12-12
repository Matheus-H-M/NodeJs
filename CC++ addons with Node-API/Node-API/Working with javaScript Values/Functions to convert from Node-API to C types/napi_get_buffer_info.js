#include <node_api.h>

// Retrieves information about a Node.js Buffer.
napi_value GPUAdapterInfo(napi_env env, napi_callback_info info) {
    napi_value args[1];
    size_t argc = 1;

    // Get the callback arguments.
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    void* data;
    size_t length;

    // Get the Buffer's underlying data and length.
    napi_get_buffer_info(env, args[0], &data, &length);

    napi_value result;

    // Create a JavaScript number containing the Buffer length.
    napi_create_uint32(env, (uint32_t)length, &result);

    return result;
}

// Initialize the native Node.js module.
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the GPUAdapterInfo JavaScript function.
    napi_create_function(env, "GPUAdapterInfo", NAPI_AUTO_LENGTH, GPUAdapterInfo, NULL, &fn);

    // Export the function.
    napi_set_named_property(env, exports, "GPUAdapterInfo", fn);

    return exports;
}