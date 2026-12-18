#include <node_api.h>

// Retrieves a JavaScript Boolean value
napi_value getSymbolIterator(napi_env env, napi_callback_info info) {
    // Declare the number of expected arguments
    size_t argc = 1;
    napi_value args[1];
    bool result;

    // Get the callback arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the JavaScript Boolean to a C++ bool
    napi_status status = napi_get_value_bool(env, args[0], &result);

    // Create a JavaScript Boolean from the result
    napi_value output;
    napi_get_boolean(env, result, &output);

    // Return the Boolean value
    return output;
}