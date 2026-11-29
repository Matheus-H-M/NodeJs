
#include <node_api.h>
#include <stdlib.h>

// Creates a BigInt from an array of 64-bit words
napi_value CreateBigInt(napi_env env, napi_callback_info info) {

    // Define the 64-bit words
    uint64_t words[] = {123456789ULL, 987654321ULL};

    // Store the resulting BigInt
    napi_value result;

    // Create the BigInt value
    napi_status status = napi_create_bigint_words(
        env,
        0,       // Sign bit: 0 = positive
        2,       // Number of words
        words,   // Array of 64-bit words
        &result  // Output BigInt value
    );

    // Check for errors
    if (status != napi_ok) return nullptr;

    // Return the created BigInt
    return result;
}

// Register the native Node.js module
NAPI_MODULE(NODE_GYP_MODULE_NAME, CreateBigInt)
