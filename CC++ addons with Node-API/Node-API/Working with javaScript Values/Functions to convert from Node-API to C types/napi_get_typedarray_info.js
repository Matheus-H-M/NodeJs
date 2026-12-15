
#include <node_api.h>

// Get information about a TypedArray
napi_value GetInfo(napi_env env, napi_callback_info info) {
    size_t argc = 1;
    napi_value args[1];

    // Get function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    size_t length;
    void* data;

    // Get TypedArray information
    napi_get_typedarray_info(
        env, args[0], NULL, &length,
        &data, NULL, NULL
    );

    // Create a JavaScript number with the array length
    napi_value result;
    napi_create_uint32(env, length, &result);

    return result;
}

// Initialize the Node.js addon
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create and export the getInfo function
    napi_create_function(env, "getInfo", NAPI_AUTO_LENGTH,
        GetInfo, NULL, &fn);

    napi_set_named_property(env, exports, "getInfo", fn);

    return exports;
}
