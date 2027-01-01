#include <node_api.h>

// Returns JavaScript null
napi_value GetNull(napi_env env, napi_callback_info info) {
    napi_value result;

    // Get the null value
    napi_get_null(env, &result);

    // Return null to JavaScript
    return result;
}

// Initialize the module
NAPI_MODULE_INIT() {
    napi_value fn;

    // Create the getNull function
    napi_create_function(env, "getNull", NAPI_AUTO_LENGTH, GetNull, NULL, &fn);

    // Export the function
    napi_set_named_property(env, exports, "getNull", fn);

    return exports;
}