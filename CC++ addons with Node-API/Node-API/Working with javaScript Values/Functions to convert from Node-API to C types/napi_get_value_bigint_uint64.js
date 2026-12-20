#include <node_api.h>
#include <stdint.h>

// Converts a JavaScript BigInt into a uint64_t value
napi_value converter(napi_env env, napi_callback_info info) {
    size_t argc = 1;
    napi_value args[1];

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    uint64_t result;
    bool lossless;

    // Convert BigInt to uint64_t
    napi_status status = napi_get_value_bigint_uint64(
        env, args[0], &result, &lossless
    );

    // Create the return value
    napi_value returnValue;
    napi_create_bigint_uint64(env, result, &returnValue);

    return returnValue;
}

// Register the Node.js native module
NAPI_MODULE(NODE_GYP_MODULE_NAME, NULL)