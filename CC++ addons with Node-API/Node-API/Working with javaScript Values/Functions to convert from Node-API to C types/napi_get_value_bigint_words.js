
#include <node_api.h>
#include <stdint.h>

// Converts a JavaScript BigInt into 64-bit words
napi_value GetWords(napi_env env, napi_callback_info info) {
    size_t argc = 1, count = 0;
    napi_value args[1];

    // Get the function arguments
    napi_get_cb_info(env, info, &argc, args, NULL, NULL);

    // Get the required number of 64-bit words
    napi_get_value_bigint_words(env, args[0], NULL, &count, NULL);

    uint64_t words[10];
    int sign = 0;

    // Extract the sign and BigInt words
    napi_get_value_bigint_words(
        env, args[0], &sign, &count, words
    );

    // Return the number of words
    napi_value result;
    napi_create_uint32(env, (uint32_t)count, &result);

    return result;
}

// Initialize the Node.js native module
NAPI_MODULE_INIT() {
    napi_value fn;

    napi_create_function(
        env, "getWords", NAPI_AUTO_LENGTH,
        GetWords, NULL, &fn
    );

    napi_set_named_property(env, exports, "getWords", fn);

    return exports;
}
