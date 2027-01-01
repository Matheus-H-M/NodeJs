#include <node_api.h>

// Callback function that returns JavaScript undefined.
napi_value GetUndefined(napi_env env, napi_callback_info info) {
    // Declare a variable to store the undefined value.
    napi_value result;

    // Get the JavaScript undefined value.
    napi_status status = napi_get_undefined(env, &result);

    // Check if the operation was successful.
    if (status != napi_ok) {
        // Throw an error if the operation failed.
        napi_throw_error(env, nullptr, "Failed to get undefined");
        return nullptr;
    }

    // Return the undefined value to JavaScript.
    return result;
}

// Initialize the native module and export its functions.
napi_value Init(napi_env env, napi_value exports) {
    // Declare a variable to store the JavaScript function.
    napi_value fn;

    // Create the native JavaScript function.
    napi_create_function(
        env,
        "getUndefined",
        NAPI_AUTO_LENGTH,
        GetUndefined,
        nullptr,
        &fn
    );

    // Export the function as getUndefined.
    napi_set_named_property(env, exports, "getUndefined", fn);

    // Return the module exports.
    return exports;
}

// Register the native module initialization function.
NAPI_MODULE(NODE_GYP_MODULE_NAME, Init)