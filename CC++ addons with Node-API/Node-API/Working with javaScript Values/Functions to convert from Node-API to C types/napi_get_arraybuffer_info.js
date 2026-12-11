#include <node_api.h>
#include <stdio.h>

// Callback to retrieve ArrayBuffer information
napi_value GetInfo(napi_env env, napi_callback_info info) {
    napi_value arg;
    size_t argc = 1;

    // Get the argument passed from JavaScript
    napi_get_cb_info(env, info, &argc, &arg, NULL, NULL);

    // Variables to store the memory address and buffer size
    void* data = NULL;
    size_t length = 0;

    // Retrieve the ArrayBuffer memory address and its length
    napi_get_arraybuffer_info(env, arg, &data, &length);

    // Print the memory address and size in bytes
    printf("Address: %p\n", data);
    printf("Length: %zu bytes\n", length);

    return NULL;
}