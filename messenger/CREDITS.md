# Mira writing tools

The opt-in local generator uses [Qwen3 0.6B](https://huggingface.co/Qwen/Qwen3-0.6B), Apache 2.0, downloaded directly as the [Unsloth Q4_K_M quantization](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/tree/50968a4468ef4233ed78cd7c3de230dd1d61a56b). The model is not bundled. Weights are cached per browser profile, separately from chat history. Generated text can be inaccurate.

The browser runtime is @wllama/wllama 2.3.5 (single-threaded WebAssembly and ESM bundle), including llama.cpp. See runtime/LICENSE.txt and runtime/LLAMA-LICENSE.txt.

The spelling index is generated from dictionary-ru, using nspell to expand word forms. Forms are lowercased, normalized for ё/е, deduplicated and filtered to Russian words. See DICTIONARY-LICENSE.txt.
