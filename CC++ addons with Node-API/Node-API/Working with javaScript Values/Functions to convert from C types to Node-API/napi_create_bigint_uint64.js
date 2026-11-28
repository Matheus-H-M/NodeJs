#include <node_api.h>
#include <stdint.h>

// Creates a JavaScript BigInt from a uint64_t value
napi_value CreateBigInt(napi_env env, napi_callback_info info) {
    napi_value result;

    // Defines an unsigned 64-bit integer
    uint64_t value = 999999999999999ULL;

    // Converts uint64_t into a JavaScript BigInt
    napi_create_bigint_uint64(env, value, &result);

    // Returns the BigInt value to JavaScript
    return result;
}

// Registers the native module initialization function
NAPI_MODULE(NODE_GYP_MODULE_NAME, CreateBigInt)