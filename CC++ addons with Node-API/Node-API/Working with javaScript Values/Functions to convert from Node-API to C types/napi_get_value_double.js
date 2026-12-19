
#include <node_api.h>

// Converts a JavaScript number into a C++ double.
napi_value _getDouble(napi_env env, napi_callback_info info) {
    // Prepare storage for one argument.
    size_t argc = 1;
    napi_value args[1];
    double result;

    // Retrieve the JavaScript function arguments.
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the JavaScript value into a C++ double.
    napi_status status = napi_get_value_double(
        env, args[0], &result
    );

    // Check whether the conversion succeeded.
    if (status != napi_ok) {
        napi_throw_type_error(env, NULL, "Expected a number");
        return NULL;
    }

    // Convert the double back into a JavaScript value.
    napi_value output;
    napi_create_double(env, result, &output);

    // Return the converted JavaScript number.
    return output;
}
