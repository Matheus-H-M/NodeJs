
#include <node_api.h>
#include <cstdlib>
#include <cstring>

// Releases the allocated memory when the JavaScript string is garbage collected.
void Finalize(napi_env env, void* data, void* hint) {
    free(data);
}

// Creates an external UTF-16 string.
napi_value CreateString(napi_env env, napi_callback_info info) {

    // Allocates memory for the UTF-16 string.
    char16_t* str = (char16_t*)malloc(12 * sizeof(char16_t));

    // Defines the original UTF-16 text.
    const char16_t text[] = u"Hello World";

    // Copies the text into the allocated buffer.
    memcpy(str, text, sizeof(text));

    napi_value result;
    bool copied;

    // Creates a JavaScript string using the external UTF-16 buffer.
    node_api_create_external_string_utf16(
        env, str, 11, Finalize, nullptr, &result, &copied
    );

    // Returns the created JavaScript string.
    return result;
}
