#include <node_api.h>
#include <stdint.h>

napi_value Converter(napi_env env, napi_callback_info info) {
    napi_value args[1], result;
    size_t argc = 1;
    int32_t numero;

    // Get the JavaScript function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the JavaScript value to a 32-bit integer
    napi_status status = napi_get_value_int32(env, args[0], &numero);

    // Check if the conversion was successful
    if (status != napi_ok)
        return NULL;

    // Create a JavaScript integer from the result
    napi_create_int32(env, numero, &result);

    return result;
}