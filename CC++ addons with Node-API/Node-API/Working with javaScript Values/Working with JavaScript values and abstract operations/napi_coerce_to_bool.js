
#include <node_api.h>

// Converts a JavaScript value into a Boolean value.
napi_value CoerceBoolean(napi_env env, napi_callback_info info) {
    // Define the number of expected arguments.
    size_t argc = 1;

    // Store the received JavaScript argument.
    napi_value args[1];

    // Store the converted Boolean result.
    napi_value result;

    // Retrieve the arguments passed to the native function.
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the input value to a JavaScript Boolean.
    napi_status status = napi_coerce_to_bool(
        env,
        args[0],
        &result
    );

    // Check whether the conversion was successful.
    if (status != napi_ok) {
        // Throw an error if the conversion fails.
        napi_throw_error(env, NULL, "Boolean conversion failed");

        // Return NULL to indicate an error.
        return NULL;
    }

    // Return the converted Boolean value to JavaScript.
    return result;
}
