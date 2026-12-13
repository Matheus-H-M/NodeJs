
#include <node_api.h>

// Function to retrieve the prototype of a JavaScript object
napi_value GetPrototype(napi_env env, napi_callback_info info) {
    // Declare an array to store the function arguments
    napi_value args[1];

    // Declare a variable to store the prototype
    napi_value result;

    // Specify the maximum number of arguments
    size_t argc = 1;

    // Retrieve the arguments passed to the function
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);

    // Get the prototype of the provided object
    napi_get_prototype(env, args[0], &result);

    // Return the retrieved prototype
    return result;
}
