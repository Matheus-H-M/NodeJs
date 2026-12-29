#include <node_api.h>

// Returns the JavaScript boolean value true
napi_value GetBoolean(napi_env env, napi_callback_info info) {
    // Declare a variable to store the boolean value
    napi_value result;

    // Retrieve the JavaScript boolean singleton (true)
    napi_get_boolean(env, true, &result);

    // Return the boolean value to JavaScript
    return result;
}