#include <node_api.h>
#include <stdint.h>

// Converts a JavaScript Number into a 64-bit integer
napi_value Convert(napi_env env, napi_callback_info info) {
    napi_value args[1];
    size_t argc = 1;
    int64_t result;

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the JavaScript Number to int64_t
    napi_status status = napi_get_value_int64(env, args[0], &result);

    // Check if the conversion succeeded
    if (status != napi_ok) {
        napi_throw_type_error(env, NULL, "Expected a number");
        return NULL;
    }

    // Convert the result back to a JavaScript Number
    napi_value output;
    napi_create_double(env, (double)result, &output);

    // Return the converted value
    return output;
}