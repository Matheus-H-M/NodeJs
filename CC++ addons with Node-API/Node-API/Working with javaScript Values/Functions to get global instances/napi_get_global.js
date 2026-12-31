#include <node_api.h>

// Returns the JavaScript global object.
napi_value GetGlobal(napi_env env, napi_callback_info info) {
    napi_value global;

    // Retrieves the global object.
    napi_get_global(env, &global);

    // Returns the global object.
    return global;
}