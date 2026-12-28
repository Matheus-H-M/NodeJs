
#include <node_api.h>
#include <stdint.h>

// Callback function that receives a JavaScript number
napi_value GetNumber(napi_env env, napi_callback_info info) {
    // Define the number of expected arguments
    size_t argc = 1;
    napi_value args[1];

    // Variable to store the converted unsigned integer
    uint32_t result;

    // Get the arguments passed from JavaScript
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Convert the JavaScript value to uint32_t
    napi_status status = napi_get_value_uint32(
        env, args[0], &result
    );

    // Variable to store the output value
    napi_value output;

    // Check if the conversion was successful
    if (status != napi_ok) {
        // Throw an error if the value is not a number
        napi_throw_type_error(env, NULL, "Expected a number");
        return NULL;
    }

    // Convert the uint32_t result back to a JavaScript number
    napi_create_uint32(env, result, &output);

    // Return the converted value to JavaScript
    return output;
}
