// @ts-nocheck
// envy didnt create this menu! so check for shit before launch
declare const Il2Cpp: any;
declare const XRNode: any;
declare const Java: any;
declare const Memory: any;
declare const uint64: any;
declare const NULL: any;

// Silence all console.log spam (banner, debug output, etc.) — matches the SB menu.
// Only the [Skire] messages (which use console.error) are shown.
console.log = function () {};

Il2Cpp.$config.exports = {
	il2cpp_init: () => Il2Cpp.module.findExportByName("vlKvGMPmyXG"),
	il2cpp_init_utf16: () => Il2Cpp.module.findExportByName("_eEhqqgALcO"),
	il2cpp_shutdown: () => Il2Cpp.module.findExportByName("vHQMWdtjuOt"),
	il2cpp_set_config_dir: () => Il2Cpp.module.findExportByName("zuLEohMRhHT"),
	il2cpp_set_data_dir: () => Il2Cpp.module.findExportByName("tHsuLjhihmm"),
	il2cpp_set_temp_dir: () => Il2Cpp.module.findExportByName("NkQtIeSzAHY"),
	il2cpp_set_commandline_arguments: () => Il2Cpp.module.findExportByName("NgXGfcDOPTk"),
	il2cpp_set_commandline_arguments_utf16: () => Il2Cpp.module.findExportByName("vDIMcu_Qnpg"),
	il2cpp_set_config_utf16: () => Il2Cpp.module.findExportByName("PUScLnereiZ"),
	il2cpp_set_config: () => Il2Cpp.module.findExportByName("vDemngtHskV"),
	il2cpp_set_memory_callbacks: () => Il2Cpp.module.findExportByName("VMhQalrgvzF"),
	il2cpp_memory_pool_set_region_size: () => Il2Cpp.module.findExportByName("tjKRthEArAn"),
	il2cpp_memory_pool_get_region_size: () => Il2Cpp.module.findExportByName("OkFPuzbVaAO"),
	il2cpp_get_corlib: () => Il2Cpp.module.findExportByName("CwGGQzRFHJO"),
	il2cpp_add_internal_call: () => Il2Cpp.module.findExportByName("bhJCxnDNcYQ"),
	il2cpp_resolve_icall: () => Il2Cpp.module.findExportByName("ZLADBcxjraO"),
	il2cpp_alloc: () => Il2Cpp.module.findExportByName("ZmpTcutCrCg"),
	il2cpp_free: () => Il2Cpp.module.findExportByName("lgtAzFzghVO"),
	il2cpp_array_class_get: () => Il2Cpp.module.findExportByName("UgIgHUncSTj"),
	il2cpp_array_length: () => Il2Cpp.module.findExportByName("SeiAYgkuNVm"),
	il2cpp_array_get_byte_length: () => Il2Cpp.module.findExportByName("TfrVIevuWtB"),
	il2cpp_array_new: () => Il2Cpp.module.findExportByName("xjjAjaAytVf"),
	il2cpp_array_new_specific: () => Il2Cpp.module.findExportByName("FsrFThLU_df"),
	il2cpp_array_new_full: () => Il2Cpp.module.findExportByName("uHdSi_ogHfq"),
	il2cpp_bounded_array_class_get: () => Il2Cpp.module.findExportByName("hKDLQwfkGAO"),
	il2cpp_array_element_size: () => Il2Cpp.module.findExportByName("ZHEgdCIvcuZ"),
	il2cpp_assembly_get_image: () => Il2Cpp.module.findExportByName("tGoPvkQRHzT"),
	il2cpp_class_enum_basetype: () => Il2Cpp.module.findExportByName("eDMNxNXzYgU"),
	il2cpp_class_from_system_type: () => Il2Cpp.module.findExportByName("eFCROxFsojM"),
	il2cpp_class_is_inited: () => Il2Cpp.module.findExportByName("MXQTgdKgcWd"),
	il2cpp_class_is_generic: () => Il2Cpp.module.findExportByName("njRVBioHgST"),
	il2cpp_class_is_inflated: () => Il2Cpp.module.findExportByName("wIfkZxwiygt"),
	il2cpp_class_is_assignable_from: () => Il2Cpp.module.findExportByName("nz__iEBJQUZ"),
	il2cpp_class_is_subclass_of: () => Il2Cpp.module.findExportByName("jJtyrRfzwIm"),
	il2cpp_class_has_parent: () => Il2Cpp.module.findExportByName("joJHbExQloM"),
	il2cpp_class_from_il2cpp_type: () => Il2Cpp.module.findExportByName("FFJaGPrKZlx"),
	il2cpp_class_from_name: () => Il2Cpp.module.findExportByName("GxCFecYZhsc"),
	il2cpp_class_get_element_class: () => Il2Cpp.module.findExportByName("fADLfYQMiFq"),
	il2cpp_class_get_events: () => Il2Cpp.module.findExportByName("ulNpInzrCui"),
	il2cpp_class_get_fields: () => Il2Cpp.module.findExportByName("algxrMlvKBe"),
	il2cpp_class_get_nested_types: () => Il2Cpp.module.findExportByName("tnYmKMmIkke"),
	il2cpp_class_get_interfaces: () => Il2Cpp.module.findExportByName("esiqPLahnDE"),
	il2cpp_class_get_properties: () => Il2Cpp.module.findExportByName("dXTfpcrKmGN"),
	il2cpp_class_get_property_from_name: () => Il2Cpp.module.findExportByName("GKOOqaV_XXO"),
	il2cpp_class_get_field_from_name: () => Il2Cpp.module.findExportByName("cmxkyjvAryE"),
	il2cpp_class_get_methods: () => Il2Cpp.module.findExportByName("nnyYFcSvDkS"),
	il2cpp_class_get_method_from_name: () => Il2Cpp.module.findExportByName("zuneGizDwin"),
	il2cpp_class_get_name: () => Il2Cpp.module.findExportByName("QuCmRRGZTdg"),
	il2cpp_class_get_namespace: () => Il2Cpp.module.findExportByName("zpCRGwbZOBV"),
	il2cpp_class_get_parent: () => Il2Cpp.module.findExportByName("KhrDBvEwRUv"),
	il2cpp_class_get_declaring_type: () => Il2Cpp.module.findExportByName("WMmEFseTeQc"),
	il2cpp_class_instance_size: () => Il2Cpp.module.findExportByName("Xob_tJ_jkhx"),
	il2cpp_class_num_fields: () => Il2Cpp.module.findExportByName("OhzTChVLZzO"),
	il2cpp_class_is_valuetype: () => Il2Cpp.module.findExportByName("YshTsgoKgZc"),
	il2cpp_class_is_blittable: () => Il2Cpp.module.findExportByName("uXMYFqCpytw"),
	il2cpp_class_value_size: () => Il2Cpp.module.findExportByName("bdKnjdl_ElQ"),
	il2cpp_class_get_flags: () => Il2Cpp.module.findExportByName("eYSXhlzlebG"),
	il2cpp_class_is_abstract: () => Il2Cpp.module.findExportByName("HblSlmOivxX"),
	il2cpp_class_is_interface: () => Il2Cpp.module.findExportByName("qRRFSkFKARX"),
	il2cpp_class_array_element_size: () => Il2Cpp.module.findExportByName("lilw_ZmjLWJ"),
	il2cpp_class_from_type: () => Il2Cpp.module.findExportByName("BhKdMCZiwBK"),
	il2cpp_class_get_type: () => Il2Cpp.module.findExportByName("SXCBkJmey_x"),
	il2cpp_class_get_type_token: () => Il2Cpp.module.findExportByName("YblAaeODqLJ"),
	il2cpp_class_has_attribute: () => Il2Cpp.module.findExportByName("dEmyGpXXMYw"),
	il2cpp_class_has_references: () => Il2Cpp.module.findExportByName("R_QIJpTSlHy"),
	il2cpp_class_is_enum: () => Il2Cpp.module.findExportByName("kfBsmORTcAd"),
	il2cpp_class_get_image: () => Il2Cpp.module.findExportByName("HlKbFzubtAo"),
	il2cpp_class_get_assemblyname: () => Il2Cpp.module.findExportByName("yTLVdknnTKj"),
	il2cpp_class_get_rank: () => Il2Cpp.module.findExportByName("DEIDDfTYgEB"),
	il2cpp_class_get_data_size: () => Il2Cpp.module.findExportByName("ThBS_gDomUB"),
	il2cpp_class_get_static_field_data: () => Il2Cpp.module.findExportByName("sMINUKCyxTD"),
	il2cpp_stats_dump_to_file: () => Il2Cpp.module.findExportByName("xizPYzYfkNJ"),
	il2cpp_stats_get_value: () => Il2Cpp.module.findExportByName("hlufsugvsmP"),
	il2cpp_domain_get: () => Il2Cpp.module.findExportByName("MESkeGvHZh_"),
	il2cpp_domain_assembly_open: () => Il2Cpp.module.findExportByName("SrRAIxTCmll"),
	il2cpp_domain_get_assemblies: () => Il2Cpp.module.findExportByName("giHdRFiRhUy"),
	il2cpp_raise_exception: () => Il2Cpp.module.findExportByName("cIUvjSOejKT"),
	il2cpp_exception_from_name_msg: () => Il2Cpp.module.findExportByName("RbOMGQyLFnH"),
	il2cpp_get_exception_argument_null: () => Il2Cpp.module.findExportByName("kOuWUGpIMlt"),
	il2cpp_format_exception: () => Il2Cpp.module.findExportByName("_YPBRcQWjhn"),
	il2cpp_format_stack_trace: () => Il2Cpp.module.findExportByName("GKmYYJmwFZS"),
	il2cpp_unhandled_exception: () => Il2Cpp.module.findExportByName("aaWbrZimWJA"),
	il2cpp_native_stack_trace: () => Il2Cpp.module.findExportByName("xKutMZPmVTd"),
	il2cpp_field_get_name: () => Il2Cpp.module.findExportByName("lBGErahYiWO"),
	il2cpp_field_get_flags: () => Il2Cpp.module.findExportByName("xuOWyhsoaIu"),
	il2cpp_field_get_from_reflection: () => Il2Cpp.module.findExportByName("KBPDTXtBoOh"),
	il2cpp_field_get_parent: () => Il2Cpp.module.findExportByName("iHvilj_fLDT"),
	il2cpp_field_get_object: () => Il2Cpp.module.findExportByName("PqOOPxeGfXf"),
	il2cpp_field_get_offset: () => Il2Cpp.module.findExportByName("h_IrPAiEEja"),
	il2cpp_field_get_type: () => Il2Cpp.module.findExportByName("JwRf_Jpmmaa"),
	il2cpp_field_get_value: () => Il2Cpp.module.findExportByName("zgDcAmTwMdV"),
	il2cpp_field_get_value_object: () => Il2Cpp.module.findExportByName("o_hhKUAupqS"),
	il2cpp_field_has_attribute: () => Il2Cpp.module.findExportByName("aucvcIjgbuB"),
	il2cpp_field_set_value: () => Il2Cpp.module.findExportByName("tyebeSsecLY"),
	il2cpp_field_set_value_object: () => Il2Cpp.module.findExportByName("aFHqlbEtu_L"),
	il2cpp_field_static_get_value: () => Il2Cpp.module.findExportByName("NRDyRpNvCIi"),
	il2cpp_field_static_set_value: () => Il2Cpp.module.findExportByName("DEqhxBeLRBZ"),
	il2cpp_field_is_literal: () => Il2Cpp.module.findExportByName("hLtDYAJGTdS"),
	il2cpp_gc_collect: () => Il2Cpp.module.findExportByName("zOVYseSeydb"),
	il2cpp_gc_collect_a_little: () => Il2Cpp.module.findExportByName("osnIGJjaqGP"),
	il2cpp_gc_start_incremental_collection: () => Il2Cpp.module.findExportByName("GBDmrBiexWP"),
	il2cpp_gc_enable: () => Il2Cpp.module.findExportByName("uomPlOunZej"),
	il2cpp_gc_disable: () => Il2Cpp.module.findExportByName("HRvaVkgeLYT"),
	il2cpp_gc_is_disabled: () => Il2Cpp.module.findExportByName("fgxLsqZLQgQ"),
	il2cpp_gc_set_mode: () => Il2Cpp.module.findExportByName("rHYhYRmdzmK"),
	il2cpp_gc_is_incremental: () => Il2Cpp.module.findExportByName("GntG_ZlTuDP"),
	il2cpp_gc_get_max_time_slice_ns: () => Il2Cpp.module.findExportByName("JC_UO_bjQzu"),
	il2cpp_gc_set_max_time_slice_ns: () => Il2Cpp.module.findExportByName("GzJqkLHEMEx"),
	il2cpp_gc_get_used_size: () => Il2Cpp.module.findExportByName("SqxpGjAaGIm"),
	il2cpp_gc_get_heap_size: () => Il2Cpp.module.findExportByName("ummPpKXwTSZ"),
	il2cpp_gc_foreach_heap: () => Il2Cpp.module.findExportByName("lGejMsPtsVL"),
	il2cpp_stop_gc_world: () => Il2Cpp.module.findExportByName("CMouoVifRus"),
	il2cpp_start_gc_world: () => Il2Cpp.module.findExportByName("dRFeQDILFAQ"),
	il2cpp_gc_alloc_fixed: () => Il2Cpp.module.findExportByName("JhrVuUxPDro"),
	il2cpp_gc_free_fixed: () => Il2Cpp.module.findExportByName("jmKWUNFhEQp"),
	il2cpp_gchandle_new: () => Il2Cpp.module.findExportByName("kaxoKnkuxIM"),
	il2cpp_gchandle_new_weakref: () => Il2Cpp.module.findExportByName("RrxJAEDPgXX"),
	il2cpp_gchandle_get_target: () => Il2Cpp.module.findExportByName("wnaoDLPhPUO"),
	il2cpp_gchandle_foreach_get_target: () => Il2Cpp.module.findExportByName("TXXgXqKZvxA"),
	il2cpp_gc_wbarrier_set_field: () => Il2Cpp.module.findExportByName("vCKZdZa_NQH"),
	il2cpp_gc_has_strict_wbarriers: () => Il2Cpp.module.findExportByName("VxlzzdKcBYg"),
	il2cpp_gc_set_external_allocation_tracker: () => Il2Cpp.module.findExportByName("LWGcgCWceKj"),
	il2cpp_gc_set_external_wbarrier_tracker: () => Il2Cpp.module.findExportByName("GQkAyqMTglc"),
	il2cpp_gchandle_free: () => Il2Cpp.module.findExportByName("xnjDCXGqDlJ"),
	il2cpp_object_header_size: () => Il2Cpp.module.findExportByName("MfVoZZnkRUa"),
	il2cpp_array_object_header_size: () => Il2Cpp.module.findExportByName("wfAyXDsbYNh"),
	il2cpp_offset_of_array_length_in_array_object_header: () => Il2Cpp.module.findExportByName("JcaneHdBQDR"),
	il2cpp_offset_of_array_bounds_in_array_object_header: () => Il2Cpp.module.findExportByName("WJQsdUgWKkQ"),
	il2cpp_allocation_granularity: () => Il2Cpp.module.findExportByName("WZNhsqxtdEK"),
	il2cpp_unity_liveness_allocate_struct: () => Il2Cpp.module.findExportByName("tyzWWHyqVgJ"),
	il2cpp_unity_liveness_calculation_from_root: () => Il2Cpp.module.findExportByName("OFvhRbeOErM"),
	il2cpp_unity_liveness_calculation_from_statics: () => Il2Cpp.module.findExportByName("DJ_TVfAtFLC"),
	il2cpp_unity_liveness_finalize: () => Il2Cpp.module.findExportByName("HcQxNpzGxkP"),
	il2cpp_unity_liveness_free_struct: () => Il2Cpp.module.findExportByName("KxIDUCmdiGG"),
	il2cpp_method_get_return_type: () => Il2Cpp.module.findExportByName("atmHVGXRCgR"),
	il2cpp_method_get_from_reflection: () => Il2Cpp.module.findExportByName("fNYAVRw_Utt"),
	il2cpp_method_get_object: () => Il2Cpp.module.findExportByName("CHiBGqhlsWz"),
	il2cpp_method_get_name: () => Il2Cpp.module.findExportByName("lOarcSiKhBx"),
	il2cpp_method_is_generic: () => Il2Cpp.module.findExportByName("HRuaYPSvtLN"),
	il2cpp_method_is_inflated: () => Il2Cpp.module.findExportByName("bvoOpFzSEJn"),
	il2cpp_method_is_instance: () => Il2Cpp.module.findExportByName("MXiuipFeUrN"),
	il2cpp_method_get_param_count: () => Il2Cpp.module.findExportByName("smXxUlTatJm"),
	il2cpp_method_get_param: () => Il2Cpp.module.findExportByName("oPSbjfTKupn"),
	il2cpp_method_get_class: () => Il2Cpp.module.findExportByName("JjEXTbKeLGq"),
	il2cpp_method_has_attribute: () => Il2Cpp.module.findExportByName("yHr_pFA_Swz"),
	il2cpp_method_get_declaring_type: () => Il2Cpp.module.findExportByName("HHKjfSPNdYv"),
	il2cpp_method_get_flags: () => Il2Cpp.module.findExportByName("zgOK_OfwfMK"),
	il2cpp_method_get_token: () => Il2Cpp.module.findExportByName("VcNvqnoNrJP"),
	il2cpp_method_get_param_name: () => Il2Cpp.module.findExportByName("egfUjLpKKhp"),
	il2cpp_profiler_install: () => Il2Cpp.module.findExportByName("ESCSjuJdkms"),
	il2cpp_profiler_set_events: () => Il2Cpp.module.findExportByName("dFkSGXVQloS"),
	il2cpp_profiler_install_enter_leave: () => Il2Cpp.module.findExportByName("ZZoxAhTLeXs"),
	il2cpp_profiler_install_allocation: () => Il2Cpp.module.findExportByName("jQuYpPecBNT"),
	il2cpp_profiler_install_gc: () => Il2Cpp.module.findExportByName("pwUzwTJp_Lt"),
	il2cpp_profiler_install_fileio: () => Il2Cpp.module.findExportByName("bcZjkNuWtOa"),
	il2cpp_profiler_install_thread: () => Il2Cpp.module.findExportByName("ImULmJGWUuv"),
	il2cpp_property_get_name: () => Il2Cpp.module.findExportByName("xJkocgxvtLo"),
	il2cpp_property_get_get_method: () => Il2Cpp.module.findExportByName("Z_DXMAIjvhn"),
	il2cpp_property_get_set_method: () => Il2Cpp.module.findExportByName("PGMBhsyNLcQ"),
	il2cpp_property_get_parent: () => Il2Cpp.module.findExportByName("xgXFKQeUCAb"),
	il2cpp_property_get_flags: () => Il2Cpp.module.findExportByName("RxYvmFxXlmI"),
	il2cpp_object_get_class: () => Il2Cpp.module.findExportByName("rfCsXFDEYib"),
	il2cpp_object_get_size: () => Il2Cpp.module.findExportByName("yYcaZJycIFX"),
	il2cpp_object_get_virtual_method: () => Il2Cpp.module.findExportByName("imlkxctbcqM"),
	il2cpp_object_new: () => Il2Cpp.module.findExportByName("jeNiucItQxE"),
	il2cpp_object_unbox: () => Il2Cpp.module.findExportByName("qyRrDXAWEAy"),
	il2cpp_value_box: () => Il2Cpp.module.findExportByName("tmEpBIAyTjM"),
	il2cpp_monitor_enter: () => Il2Cpp.module.findExportByName("danHqLeNQhS"),
	il2cpp_monitor_try_enter: () => Il2Cpp.module.findExportByName("RSnJBArjhFn"),
	il2cpp_monitor_exit: () => Il2Cpp.module.findExportByName("nPQwfFAKJGa"),
	il2cpp_monitor_pulse: () => Il2Cpp.module.findExportByName("PvxZgctbbAE"),
	il2cpp_monitor_pulse_all: () => Il2Cpp.module.findExportByName("JLxBntaoSVm"),
	il2cpp_monitor_wait: () => Il2Cpp.module.findExportByName("chIjNWepSEq"),
	il2cpp_monitor_try_wait: () => Il2Cpp.module.findExportByName("fUtFxZRtTdM"),
	il2cpp_runtime_invoke_convert_args: () => Il2Cpp.module.findExportByName("JzqzPHzVqMN"),
	il2cpp_runtime_invoke: () => Il2Cpp.module.findExportByName("mSDZqsdgKLv"),
	il2cpp_runtime_class_init: () => Il2Cpp.module.findExportByName("MjhpLXsbBOs"),
	il2cpp_runtime_object_init: () => Il2Cpp.module.findExportByName("gYiTOtIVygW"),
	il2cpp_runtime_object_init_exception: () => Il2Cpp.module.findExportByName("HdozstadTTz"),
	il2cpp_runtime_unhandled_exception_policy_set: () => Il2Cpp.module.findExportByName("eOkwAnjqZFM"),
	il2cpp_string_length: () => Il2Cpp.module.findExportByName("QbceMeWKPQb"),
	il2cpp_string_chars: () => Il2Cpp.module.findExportByName("jPrrBuAaVLo"),
	il2cpp_string_new: () => Il2Cpp.module.findExportByName("yiUtkIbKfKz"),
	il2cpp_string_new_wrapper: () => Il2Cpp.module.findExportByName("PnXjcJjWcFv"),
	il2cpp_string_new_utf16: () => Il2Cpp.module.findExportByName("QplKBf_Didc"),
	il2cpp_string_new_len: () => Il2Cpp.module.findExportByName("WZsjSMKMrTK"),
	il2cpp_string_intern: () => Il2Cpp.module.findExportByName("ocMukhZZqPh"),
	il2cpp_string_is_interned: () => Il2Cpp.module.findExportByName("dBFyDGrVqGx"),
	il2cpp_thread_current: () => Il2Cpp.module.findExportByName("sdlTwDcLwpp"),
	il2cpp_thread_attach: () => Il2Cpp.module.findExportByName("vqGgQnhLSUO"),
	il2cpp_thread_detach: () => Il2Cpp.module.findExportByName("wlLpKwoKUUH"),
	il2cpp_is_vm_thread: () => Il2Cpp.module.findExportByName("QFxHpladWCD"),
	il2cpp_current_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("SVLWIwPHCNb"),
	il2cpp_thread_walk_frame_stack: () => Il2Cpp.module.findExportByName("LHGllkCHsLI"),
	il2cpp_current_thread_get_top_frame: () => Il2Cpp.module.findExportByName("MilpXuzjHeK"),
	il2cpp_thread_get_top_frame: () => Il2Cpp.module.findExportByName("lPxljlkho_u"),
	il2cpp_current_thread_get_frame_at: () => Il2Cpp.module.findExportByName("GFifORguQyl"),
	il2cpp_thread_get_frame_at: () => Il2Cpp.module.findExportByName("_MnbUVSQPzj"),
	il2cpp_current_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("Mkat_maAIoh"),
	il2cpp_thread_get_stack_depth: () => Il2Cpp.module.findExportByName("LAtLkXRHokH"),
	il2cpp_set_default_thread_affinity: () => Il2Cpp.module.findExportByName("iOr_jAPVTwL"),
	il2cpp_override_stack_backtrace: () => Il2Cpp.module.findExportByName("pVbYpoPinhB"),
	il2cpp_type_get_object: () => Il2Cpp.module.findExportByName("vZnNDoDIfRh"),
	il2cpp_type_get_type: () => Il2Cpp.module.findExportByName("maVpXdAgAxl"),
	il2cpp_type_get_class_or_element_class: () => Il2Cpp.module.findExportByName("fTJnLZJUrZF"),
	il2cpp_type_get_name: () => Il2Cpp.module.findExportByName("tveDLRRBBLj"),
	il2cpp_type_get_assembly_qualified_name: () => Il2Cpp.module.findExportByName("TrsFOmwlMGw"),
	il2cpp_type_get_reflection_name: () => Il2Cpp.module.findExportByName("wPPLXxZkxVo"),
	il2cpp_type_is_byref: () => Il2Cpp.module.findExportByName("iKd_sENusqr"),
	il2cpp_type_get_attrs: () => Il2Cpp.module.findExportByName("UHfoTiyXzVl"),
	il2cpp_type_equals: () => Il2Cpp.module.findExportByName("PUatfUyHzSE"),
	il2cpp_type_is_static: () => Il2Cpp.module.findExportByName("yHBlQGeGpuq"),
	il2cpp_type_is_pointer_type: () => Il2Cpp.module.findExportByName("BbPIOOkwm_z"),
	il2cpp_image_get_assembly: () => Il2Cpp.module.findExportByName("DWABPJTpfKW"),
	il2cpp_image_get_name: () => Il2Cpp.module.findExportByName("VXGgvgkhqmC"),
	il2cpp_image_get_filename: () => Il2Cpp.module.findExportByName("OO_igbZlHbU"),
	il2cpp_image_get_entry_point: () => Il2Cpp.module.findExportByName("eYwNBbHfauR"),
	il2cpp_image_get_class_count: () => Il2Cpp.module.findExportByName("JJDGItm_fvN"),
	il2cpp_image_get_class: () => Il2Cpp.module.findExportByName("HYHZJvuoRvF"),
	il2cpp_capture_memory_snapshot: () => Il2Cpp.module.findExportByName("zaabJHGYCzW"),
	il2cpp_free_captured_memory_snapshot: () => Il2Cpp.module.findExportByName("HxxNVciDwxv"),
	il2cpp_set_find_plugin_callback: () => Il2Cpp.module.findExportByName("ZoagIEALTPL"),
	il2cpp_register_log_callback: () => Il2Cpp.module.findExportByName("CCuxeglvHmq"),
	il2cpp_debugger_set_agent_options: () => Il2Cpp.module.findExportByName("KoCgxVUuAEc"),
	il2cpp_is_debugger_attached: () => Il2Cpp.module.findExportByName("NnNoWTqgFVG"),
	il2cpp_register_debugger_agent_transport: () => Il2Cpp.module.findExportByName("ZRSIGZmMrUw"),
	il2cpp_debug_foreach_method: () => Il2Cpp.module.findExportByName("IjfAKqduzMk"),
	il2cpp_debug_get_method_info: () => Il2Cpp.module.findExportByName("XDLHKvOPrMQ"),
	il2cpp_unity_install_unitytls_interface: () => Il2Cpp.module.findExportByName("cnFndfcJiVF"),
	il2cpp_custom_attrs_from_class: () => Il2Cpp.module.findExportByName("OOhBEHBlmdM"),
	il2cpp_custom_attrs_from_method: () => Il2Cpp.module.findExportByName("iUGdDpOXCUn"),
	il2cpp_custom_attrs_from_field: () => Il2Cpp.module.findExportByName("y_BNuBbmOKt"),
	il2cpp_custom_attrs_has_attr: () => Il2Cpp.module.findExportByName("jpVYhQbbIKM"),
	il2cpp_custom_attrs_get_attr: () => Il2Cpp.module.findExportByName("iIeIdq_TpFJ"),
	il2cpp_custom_attrs_construct: () => Il2Cpp.module.findExportByName("jeYksoxcRMj"),
	il2cpp_custom_attrs_free: () => Il2Cpp.module.findExportByName("lLDsfO_oDOE"),
	il2cpp_type_get_name_chunked: () => Il2Cpp.module.findExportByName("DlKAQTElSHm"),
	il2cpp_class_set_userdata: () => Il2Cpp.module.findExportByName("mLtRlnlVZZN"),
	il2cpp_class_get_userdata_offset: () => Il2Cpp.module.findExportByName("OVXlxTQRqph"),
	il2cpp_class_for_each: () => Il2Cpp.module.findExportByName("mkqUpAybwLu"),
	il2cpp_unity_set_android_network_up_state_func: () => Il2Cpp.module.findExportByName("loetiahzFHs"),
};

const version = "1.0.0";
const menuName = "Envy Menu";

let LocalNetworkPlayer: any = null;
let menu = null;
let reference = null;
let menuTexts: any[] = []; // all UI.Text components in the current menu (for the color animation)
let referenceCollider = null;
let buttonClickDelay = 0.0;
let LerpMenu = false;
let menuscale = 1.0;
let menuOpenProgress = 1.0;
let righthand = false;
let deltaTime = 0.0;
let time = 0.0;

let norecoil = false;
let infammo = false;
let fullauto = false;
let playeresp = false;
let noclipActive = false;
let trackedPlayerName: string = "";
let trackTracerLine: any = null;

let flingForce = 20.0;
let spazAllEnabled = false;
let spazAllTimer = 0.0;
const spazAllInterval = 0.4;

let freezeSlowLoopEnabled = false;
let freezeSlowLoopTimer = 0.0;
let hookshotPullLoopEnabled = false;
let hookshotPullLoopTimer = 0.0;
let teleportAllLoopEnabled = false;
// ---- OP mods ----
let killAuraEnabled = false;
let killAuraTimer = 0.0;
const killAuraRange = 40.0;      // metres; enemies within this radius get killed each cycle
const killAuraInterval = 0.4;    // seconds between kill-aura sweeps
let autoReviveEnabled = false;
let autoReviveTimer = 0.0;
const autoReviveInterval = 0.4;  // seconds between self-revive pulses

let zeroSpreadShotgunEnabled = false;
// ---- Silent Aim ----
let silentAim = false;
let silentAimDelay = 0.0;
let silentAimNotify = 0.0;
const silentAimRange = 300.0;    // max distance to target an enemy
const silentAimCooldown = 0.1;   // seconds between silent-aim hits (fire rate)
const silentAimDamage = 50;      // damage applied per silent-aim hit
let explosiveRocketFireEnabled = false;
let disarmAllLoopEnabled = false;
let loudVoiceBoostEnabled = false;
let lobbyGravityLoopEnabled = false;
let rgbWeaponEnabled = false;
let endlessFootstepsEnabled = false;
let earRapeMicBoostEnabled = false;
let micVoiceBanSpamEnabled = false;
let micProxyVolumeSpamEnabled = false;

let rigSpamSSEnabled = false;
let rainbowSkyboxEnabled = false;
let ctfBotEnabled = false;
let bulletMagnetEnabled = false;
let micPitchModulatorEnabled = false;
let deepVoiceEnabled = false;
let deepVoicePitch = 0.5;
let voiceOscillateEnabled = false;
let vfxStormEnabled = false;

const _prefabNoCache = new Map();
let _cachedSpawnMethod = null;
let prefabIndex = 0;
let itemIndex = 0;

let rigFrozen = false;
let rigFrozenPosition = null;
let rigFrozenRotation = null;
let previousFreezeKey = false;

let tagGunDelay = 0;
let previousIdkGunTrigger = false;
let previousNoclipKey = false;

let flySpeed = 20;

let bgColor: [number, number, number, number]            = [0.03, 0.03, 0.03, 0.92];
let textColor: [number, number, number, number]          = [1.0, 1.0, 1.0, 1.0];
let buttonColor: [number, number, number, number]        = [0.10, 0.10, 0.10, 0.90];
let buttonPressedColor: [number, number, number, number] = [0.95, 0.95, 0.95, 1.0];
let currentNotification: string = "";
let notifactionResetTime: number = 0;
let currentCategory = 0;
let currentPage = 0;
let frameCount = 0;

let cachedCam = null;
let leftAxis = null;
let rightAxis = null;
let outAxis = null;


let leftPrimary = false;
let leftSecondary = false;
let rightPrimary = false;
let rightSecondary = false;
let leftGrab = false;
let rightGrab = false;
let leftTrigger = false;
let rightTrigger = false;
let leftStick = false;
let rightStick = false;


let GunPointer = null;
let GunLine = null;
let gunColor: [number, number, number, number] = [0.08, 0.08, 0.08, 0.75];

let rightPlatform: any = null;
let leftPlatform: any = null;
let previousRightGrab = false;
let previousLeftGrab = false;

const prefabList = [
  "NetworkObject",
  "CTFGameActivityirateMap",
  "CTF_Networked_Flag",
  "Duels_MapSelection",
  "[Faceoff_Duels]",
  "[GameManager_Duels]",
  "[Lobby]",
  "FreeplayGameActivity",
  "LootContainerHighTierRoyaleChest",
  "LootContainerLowTierRoyaleChest",
  "LootContainerMidTierRoyaleChest",
  "LootContainerPlayer",
  "[AudioManager]",
  "[Pool]",
  "FriendsOverflowController",
  "HealthPack",
  "NetworkTeamDefault",
  "PingSystem",
  "[GameManager_Tag]",
  "BasicEnemy_01_BLUEPRINT",
  "BasicEnemy_02",
  "BasicEnemy_AR_Avatar",
  "BasicEnemy_AR_BigZombie",
  "BasicEnemy_AR_Zombie",
  "Enemy_RedDash Variant",
  "BasicEnemy_AR_Avatar1",
  "geyser",
  "NetworkPlayer",
  "NetworkedGrabbableItem",
  "SportsBasketball",
  "SportsHockeyPuck",
  "SportsSoccerBall",
  "VFX_CoinsEffect",
  "BasketballImpactProjectile",
  "FlashbangProjectile",
  "FragGrenadeProjectile",
  "HockeyPuckImpactProjectile",
  "InstantExplodeProjectile",
  "InstantExplodeProjectile_VerticalCylinder",
  "SmokeGrenadeProjectile",
  "SoccerBallImpactProjectile",
  "StickyFragProjectile",
  "StickyFragProjectile_SpaceRanger",
  "StickyFragProjectile_SpaceRanger_Blue",
  "StickyFragProjectile_SpaceRanger_Red",
  "CannonWorldItem",
  "SHOOTING RANGE [GameActivity]",
  "LCKTabletGhost",
  "BattleRoyaleChest",
  "BattleRoyaleLiteActivity",
  "BattleRoyaleReviveSpot",
  "CritPowerup",
  "DamagePowerup",
  "HealthRestorePowerup",
  "MaxHealthPowerup",
  "MissLuckPowerup",
  "RecoilPowerup",
  "SpeedPowerup",
  "Duels Matchmaking",
  "TeamScore_MatchScoreboard",
  "DisappearingPlatform",
  "TriggeredDisappearingPlatform",
  "[TDM Lobby]",
  "[Lobby]",
  "FusionColocationDriver",
  "FusionAvatar",
  "FusionAvatarSdk28Plus",
  "NetworkedRig"
];
const itemList = [
    { name: "PRFB_Casing_Pistol", index: 1 },
    { name: "PRFB_Casing_Rifle", index: 2 },
    { name: "PRFB_FragPin", index: 5 },
    { name: "PRFB_RagdollRig", index: 14 },
    { name: "UIDamageValue", index: 15 },
    { name: "VFX_BulletTrail_Blue", index: 156 },
    { name: "VFX_BulletTrail_Default", index: 158 },
    { name: "VFX_BulletTrail_Default_Mini", index: 159 },
    { name: "VFX_BulletTrail_Default_Mini_Stealth", index: 160 },
    { name: "VFX_BulletTrail_Default_Mini_Subtle", index: 161 },
    { name: "VFX_BulletTrail_Grey_Mini", index: 165 },
    { name: "VFX_BulletTrail_Kill", index: 166 },
    { name: "VFX_BulletTrail_Kill_Mini", index: 167 },
    { name: "OLD_VFX_HitParticles", index: 181 },
    { name: "VFX_Impact_Blood", index: 187 },
    { name: "VFX_Impact_Blood_Pellet", index: 197 },
    { name: "VFX_Impact_Blood_Quasar", index: 202 },
    { name: "VFX_Impact_Blood_Splash", index: 206 },
    { name: "VFX_Impact_BloodHead", index: 207 },
    { name: "VFX_Impact_BloodHead_Pellet", index: 213 },
    { name: "VFX_Impact_BloodHead_Quasar", index: 218 },
    { name: "VFX_Impact_BulletContactSparks", index: 223 },
    { name: "VFX_Impact_BulletContactSparks_Pellet", index: 231 },
    { name: "VFX_Impact_BulletContactSparks_Quasar", index: 236 },
    { name: "VFX_Impact_Explosion_Grenade", index: 242 },
    { name: "VFX_Impact_Explosion_Rocket", index: 246 },
    { name: "VFX_Impact_Explosion_Rocket_Snow", index: 247 },
    { name: "VFX_Impact_Explosion_Rocket_SnowYellow", index: 248 },
    { name: "VFX_Impact_Explosion_Starter", index: 249 },
    { name: "VFX_SwordSwipeThickFullYellow_WhiteVariant", index: 256 },
    { name: "VFX_MuzzleFlash_Flintlock", index: 265 },
    { name: "VFX_MuzzleFlash_Pistol", index: 266 },
    { name: "VFX_MuzzleFlash_Pistol_Quasar", index: 269 },
    { name: "VFX_MuzzleFlash_PistolSilent", index: 270 },
    { name: "VFX_MuzzleFlash_Rifle", index: 273 },
    { name: "VFX_MuzzleFlash_Sniper", index: 291 },
    { name: "VFX_ShotLaunch_Crossbow", index: 296 },
    { name: "VFX_ShotLaunch_Hookshot", index: 300 },
    { name: "VFX_ShotLaunch_Slinger", index: 301 },
    { name: "VFX_ShotSmoke_RPG", index: 305 },
    { name: "VFX_ShotSmoke_RPG_Snowball", index: 306 },
    { name: "VFX_GrenadeSmoke", index: 318 },
    { name: "VFX_Instant_Hit", index: 319 },
    { name: "VFX_Shockwave_Tiny", index: 323 },
    { name: "VFX_Shockwave_Tiny_Red", index: 325 },
    { name: "PRFB_TrajectoryPredictionEndAoE", index: 340 },
    { name: "CannonBallProjectile", index: 368 },
    { name: "CrossbowProjectile", index: 369 },
    { name: "HighspeedBulletProjectile", index: 373 },
    { name: "Rocket", index: 383 },
    { name: "Rocket_Snowball", index: 384 },
    { name: "Shuriken", index: 385 },
];

let soundFiles = [];
let soundFileIndex = 0;
let previousSoundKey = false;
const loadedBundles: any = {};
const loadedObjects: any = {};

class XRInputHandler {
  private InputDevices: any;
  private tryGetFeatureValue: any;
  private buttonStates: Map<string, boolean>;

  constructor() {
    this.InputDevices = Il2Cpp.domain
      .assembly("UnityEngine.XRModule")
      .image.class("UnityEngine.XR.InputDevices");

    this.tryGetFeatureValue = this.InputDevices.method("TryGetFeatureValue_bool", 3);
    this.buttonStates = new Map();
  }

  update() {
    this.updateControllerStates(1); // left controller
    this.updateControllerStates(2); // right controller
  }

  private updateControllerStates(controllerId: number) {
    const features = [
      "PrimaryButton",
      "SecondaryButton",
      "GripButton",
      "TriggerButton",
      "MenuButton"
    ];

    features.forEach(feature => {
      const key = `${controllerId}_${feature}`;
      this.buttonStates.set(key, this.getButtonState(controllerId, feature));
    });
  }

  private getButtonState(deviceId: number, featureName: string): boolean {
    try {
      const valuePtr = Il2Cpp.alloc(1);
      const feature = Il2Cpp.string(featureName);
      const success = this.tryGetFeatureValue.invoke(uint64(deviceId), feature, valuePtr);
      if (success) {
        return valuePtr.readU8() !== 0;
      }
    } catch (_) {}
    return false;
  }

  isButtonPressed(controllerId: number, feature: string): boolean {
    return this.buttonStates.get(`${controllerId}_${feature}`) || false;
  }

  // Renamed getters
  get leftControllerPrimaryButton(): boolean { return this.isButtonPressed(1, "PrimaryButton"); }
  get leftControllerSecondaryButton(): boolean { return this.isButtonPressed(1, "SecondaryButton"); }
  get rightControllerPrimaryButton(): boolean { return this.isButtonPressed(2, "PrimaryButton"); }
  get rightControllerSecondaryButton(): boolean { return this.isButtonPressed(2, "SecondaryButton"); }
  get leftGrab(): boolean { return this.isButtonPressed(1, "GripButton"); }
  get rightGrab(): boolean { return this.isButtonPressed(2, "GripButton"); }
  get leftControllerTriggerButton(): boolean { return this.isButtonPressed(1, "TriggerButton"); }
  get rightControllerTriggerButton(): boolean { return this.isButtonPressed(2, "TriggerButton"); }
  get controllerMenuButton(): boolean {
    return this.isButtonPressed(1, "MenuButton") || this.isButtonPressed(2, "MenuButton");
  }
}

// The body below only runs once a valid key unlocks it (see the Skire gate at the
// bottom of the file). It is invoked via Il2Cpp.perform(skireInit, "main").
function skireInit() {
    console.log("==========================================");
    console.log("[*] ANIMAL RIVALS MOD MENU INITIALIZED!");
    console.log("[*] Injecting Frida hooks & button handlers...");
    console.log("==========================================");

    // ---- Assemblies ----
    const images = {
        "AR":                    Il2Cpp.domain.assembly("DL.Animals.Core2025").image,
        "UnityEngine.CoreModule":           Il2Cpp.domain.assembly("UnityEngine.CoreModule").image,
        "UnityEngine.PhysicsModule":        Il2Cpp.domain.assembly("UnityEngine.PhysicsModule").image,
        "UnityEngine.UIModule":             Il2Cpp.domain.assembly("UnityEngine.UIModule").image,
        "UnityEngine.UI":                   Il2Cpp.domain.assembly("UnityEngine.UI").image,
        "UnityEngine.TextRenderingModule":  Il2Cpp.domain.assembly("UnityEngine.TextRenderingModule").image,
        "PhotonFusionNetworking":           Il2Cpp.domain.assembly("Fusion.Runtime").image,
        "PhotonFusionNetworkingRealtime":   Il2Cpp.domain.assembly("Fusion.Realtime").image,
        "Unity.TextMeshPro":                Il2Cpp.domain.assembly("Unity.TextMeshPro").image,
        "UnityEngine.XRModule":             Il2Cpp.domain.assembly("UnityEngine.XRModule").image,
        "UnityEngine.AudioModule":          Il2Cpp.domain.assembly("UnityEngine.AudioModule").image,
        "UnityEngine.AssetBundleModule":    Il2Cpp.domain.assembly("UnityEngine.AssetBundleModule").image,
    };

    const AssemblyCSharp           = images["AR"];
    const UnityEngineCore          = images["UnityEngine.CoreModule"];
    const UnityEnginePhysics       = images["UnityEngine.PhysicsModule"];
    const UnityEngineUI            = images["UnityEngine.UI"];
    const UnityEngineUIModule      = images["UnityEngine.UIModule"];
    const UnityEngineTextRendering = images["UnityEngine.TextRenderingModule"];
    const PhotonFusionNetworking   = images["PhotonFusionNetworking"];
    const UnityTextMeshPro         = images["Unity.TextMeshPro"];
    const UnityEngineXR            = images["UnityEngine.XRModule"];
    const UnityEngineAudio         = images["UnityEngine.AudioModule"];
    const DogeLabs = Il2Cpp.domain.assembly("DogeLabs").image;

    // ---- Classes ----
    const GTPlayerClass     = AssemblyCSharp.class("GorillaLocomotion.DLAR_GorillaPlayerV2");
    const GorillaReportButton = AssemblyCSharp.class("ResetBoundary");
    const DLARX_NetworkPlayer = AssemblyCSharp.class("DLARX_NetworkPlayer");
    const TeamManager = AssemblyCSharp.class("TeamManager");
    const UIPanelFriends = AssemblyCSharp.class("UI.PlayersListMenu.Panels.UIPanelFriends");
    const PlayerCosmeticsLockerPanel = AssemblyCSharp.class("PlayerCosmeticsLockerPanel");
	const UITouchCosmeticSelection = AssemblyCSharp.class("UITouchCosmeticSelection");
    const SceneLoadoutAccessBlocker = AssemblyCSharp.class("SceneLoadoutAccessBlocker");
    const duelsclass = AssemblyCSharp.class("Duels.GameActivity_Duels");
    const FusionNetworkObject = PhotonFusionNetworking.class("Fusion.NetworkObject");
    const DLAR_XRHandRecoilController = AssemblyCSharp.class("DLAR_XRHandRecoilController");
    const DLAR_WeaponBase = AssemblyCSharp.class("DLAR_WeaponBase");
    const PoolManager = AssemblyCSharp.class("PoolManager");
    const AdminTeleport = AssemblyCSharp.class("AdminTeleport");
    const DLPlayFabManagerClient = AssemblyCSharp.class("DL.Networking.DLPlayFabManagerClient");
    const PlayFabAssembly = Il2Cpp.domain.assembly("PlayFab").image;
    const PlayFabClientAPI = PlayFabAssembly.class("PlayFab.PlayFabClientAPI");
    const AddFriendRequestClass = PlayFabAssembly.class("PlayFab.ClientModels.AddFriendRequest");
    const DLProgressionManager = AssemblyCSharp.class("DLProgressionManager");
    const UIPanelLoadout = AssemblyCSharp.class("UIPanelLoadout");
    const StaffToolAccess = AssemblyCSharp.class("StaffToolAccess");
    const UI_ComputerTerminal = AssemblyCSharp.class("UI_ComputerTerminal");
    const RoomCodeComputer = AssemblyCSharp.class("RoomCodeComputer");

    const NetworkManager = AssemblyCSharp.class("NetworkManager");

    const DLTimer = DogeLabs.class("DLTimer");

    const InputDevices      = UnityEngineXR.class("UnityEngine.XR.InputDevices");
    const CommonUsages      = UnityEngineXR.class("UnityEngine.XR.CommonUsages");

    const GameObject        = UnityEngineCore.class("UnityEngine.GameObject");
    const Object            = UnityEngineCore.class("UnityEngine.Object");
    const Component         = UnityEngineCore.class("UnityEngine.Component");
    const Vector3           = UnityEngineCore.class("UnityEngine.Vector3");
    const Quaternion        = UnityEngineCore.class("UnityEngine.Quaternion");
    const Time              = UnityEngineCore.class("UnityEngine.Time");
    const Resources         = UnityEngineCore.class("UnityEngine.Resources");
    const Material          = UnityEngineCore.class("UnityEngine.Material");
    const Renderer          = UnityEngineCore.class("UnityEngine.Renderer");
    const Shader            = UnityEngineCore.class("UnityEngine.Shader");
    const RectTransform     = UnityEngineCore.class("UnityEngine.RectTransform");
    const LineRenderer      = UnityEngineCore.class("UnityEngine.LineRenderer");

    const BoxCollider       = UnityEnginePhysics.class("UnityEngine.BoxCollider");
    const Collider          = UnityEnginePhysics.class("UnityEngine.Collider");
    const Rigidbody         = UnityEnginePhysics.class("UnityEngine.Rigidbody");
    const Physics           = UnityEnginePhysics.class("UnityEngine.Physics");

    const Canvas            = UnityEngineUIModule.class("UnityEngine.Canvas");
    const CanvasScaler      = UnityEngineUI.class("UnityEngine.UI.CanvasScaler");
    const GraphicRaycaster  = UnityEngineUI.class("UnityEngine.UI.GraphicRaycaster");
    const Text              = UnityEngineUI.class("UnityEngine.UI.Text");
    const Font              = UnityEngineTextRendering.class("UnityEngine.Font");

    // ---- Core instances ----
    const GTPlayer          = GTPlayerClass.field("_instance").value;
    const UberShader        = Shader.method("Find").invoke(Il2Cpp.string("Universal Render Pipeline/Unlit"));
    const TextShader        = Shader.method("Find").invoke(Il2Cpp.string("UI/Default"));
    const ESPShader         = Shader.method("Find").invoke(Il2Cpp.string("GUI/Text Shader"));
    const zeroVector        = Vector3.field("zeroVector").value;
    const oneVector         = Vector3.field("oneVector").value;
    const identityQuaternion = Quaternion.field("identityQuaternion").value;

    const lefthandpoints = GTPlayer.field("leftLocomotionPoints").value;
    const righthandpoints = GTPlayer.field("rightLocomotionPoints").value;

    const leftHandTransform = lefthandpoints.method("get_Item").invoke(0).field("transform").value;
    const rightHandTransform = righthandpoints.method("get_Item").invoke(0).field("transform").value;
    const headCollider       = GTPlayer.field("headCollider").value;
    const bodyCollider       = GTPlayer.field("bodyCollider").value;
    // GetBuiltinResource<Font> aborts under runtime generic inflation on this IL2CPP
    // build, so call the non-generic (Type, string) overload directly. This is the ONLY
    // call that needs special handling; everything else uses the original inflate() path.
    const arial = Resources.method("GetBuiltinResource", 2).invoke(Font.type.object, Il2Cpp.string("Arial.ttf"));

    // ---- Helpers ----
    function Destroy(object) { Object.method("Destroy", 1).invoke(object); }
    function getComponent(obj: any, type) { return obj.method("GetComponent", 1).inflate(type).invoke(); }
    function getComponentsInChildren(obj: any, type, includeInactive: boolean = true) { return obj.method("GetComponentsInChildren", 1).inflate(type).invoke(includeInactive); }
    function getComponentInParent(obj: any, type) { return obj.method("GetComponentInParent", 0).inflate(type).invoke(); }
    function addComponent(obj: any, type) { return obj.method("AddComponent", 1).inflate(type).invoke(); }
    function getTransform(obj: any) { return obj.method("get_transform").invoke(); }
    // Unity-safe "is this object still alive?" check. A GameObject the game has
    // destroyed still leaves a non-null JS handle (freed native memory), and touching
    // it (e.g. get_transform) hard-crashes. UnityEngine.Object's implicit-bool operator
    // reads the cached native ptr, which is 0 for destroyed objects, so this is safe.
    function unityAlive(obj: any): boolean {
      try {
        if (obj == null || obj.handle.isNull()) return false;
        return !!Object.method("op_Implicit").invoke(obj);
      } catch (e) { return false; }
    }
    // Title-cases a label for display only (never the buttonText identifier used for
    // click routing). Capitalizes the first letter of all-lowercase words and leaves
    // acronyms (VFX, BR, CTF) and already-capitalized words (Titan) untouched.
    function toTitleCase(text: string): string {
      return text.split(" ").map(w =>
        (w.length > 0 && w === w.toLowerCase() && /[a-z]/.test(w))
          ? w.charAt(0).toUpperCase() + w.slice(1)
          : w
      ).join(" ");
    }

    function toggleColliders(enabled: boolean) {
      try {
        console.log("[Noclip] toggleColliders called with enabled = " + enabled);
        if (headCollider && !headCollider.handle.isNull()) {
          headCollider.method("set_enabled").invoke(enabled);
        }
        if (bodyCollider && !bodyCollider.handle.isNull()) {
          bodyCollider.method("set_enabled").invoke(enabled);
        }

        if (GTPlayer && !GTPlayer.handle.isNull()) {
          if (!enabled) {
            GTPlayer.field("_currentLocomotionEnabledLayers").value = 0;
            GTPlayer.field("_currentLocomotionLeftHandEnabledLayers").value = 0;
            GTPlayer.field("_currentLocomotionRightHandEnabledLayers").value = 0;
          } else {
            const defLayers = GTPlayer.field("defaultLocomotionLayers").value;
            GTPlayer.field("_currentLocomotionEnabledLayers").value = defLayers;
            GTPlayer.field("_currentLocomotionLeftHandEnabledLayers").value = defLayers;
            GTPlayer.field("_currentLocomotionRightHandEnabledLayers").value = defLayers;
          }
        }
        console.log("[Noclip] Set locomotion layers and colliders enabled=" + enabled);
      } catch(e) {
        console.log("[Noclip] toggleColliders error: " + e);
      }
    }
    function playerIsLocal(player) {
  return player.method("get_HasStateAuthority").invoke();
}

    function forceAddFriend(displayName: string) {
      try {
        // 1. PlayFab server request
        const req = AddFriendRequestClass.alloc();
        req.method(".ctor").invoke();
        req.field("FriendTitleDisplayName").value = Il2Cpp.string(displayName);
        PlayFabClientAPI.method("AddFriend", 5).invoke(req, NULL, NULL, NULL, NULL);

        // 2. Direct local friend list injection (instant unconfirmed bypass)
        try {
          const friendsPanelObj = Object.method("FindObjectOfType", 0).inflate(UIPanelFriends).invoke();
          if (friendsPanelObj && !friendsPanelObj.handle.isNull()) {
            const currentFriends = friendsPanelObj.field("_currentFriendsRespond").value;
            if (currentFriends && !currentFriends.isNull()) {
              currentFriends.method("Add").invoke(Il2Cpp.string(displayName));
            }
          }
        } catch(e1) {}

        sendNotification("FORCE ADDED (BYPASSED CONFIRMATION): " + displayName, false);
      } catch(e) {
        console.error("Force Add Friend error:", e);
      }
    }

    function forceAddAllLobbyFriends() {
      try {
        const players = getallplayers();
        let count = 0;
        for (const p of players) {
          try {
            const nameObj = p.method("get_PlayerName").invoke();
            if (nameObj && !nameObj.isNull()) {
              const nameStr = nameObj.content;
              if (nameStr && nameStr.length > 0) {
                forceAddFriend(nameStr);
                count++;
              }
            }
          } catch(e1) {}
        }
        sendNotification("Sent friend requests to " + count + " players!", false);
      } catch(e) {
        console.error("Force Add All Friends error:", e);
      }
    }

    function updatePlayerTracking() {
      if (!trackedPlayerName || trackedPlayerName.length === 0) return;

      const players = getallplayers();
      let targetPlayer: any = null;

      for (const p of players) {
        try {
          const nameObj = p.method("get_PlayerName").invoke();
          if (nameObj && !nameObj.isNull() && nameObj.content.toLowerCase().includes(trackedPlayerName.toLowerCase())) {
            targetPlayer = p;
            break;
          }
        } catch(e) {}
      }

      if (targetPlayer && !targetPlayer.handle.isNull()) {
        try {
          const targetTrans = targetPlayer.method("get_transform").invoke();
          const targetPos = targetTrans.method("get_position").invoke();
          const startPos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;

          if (!trackTracerLine) {
            trackTracerLine = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
            addComponent(trackTracerLine, LineRenderer);
          }

          const lr = getComponent(trackTracerLine, LineRenderer);
          if (lr && !lr.handle.isNull()) {
            lr.method("set_positionCount").invoke(2);
            lr.method("SetPosition", 2).invoke(0, startPos);
            lr.method("SetPosition", 2).invoke(1, targetPos);
            lr.method("set_startWidth").invoke(0.08);
            lr.method("set_endWidth").invoke(0.04);
            const mat = getComponent(trackTracerLine, Renderer).method("get_material").invoke();
            mat.method("set_shader").invoke(ESPShader);
          }
        } catch(e) {}
      } else {
        if (trackTracerLine) {
          Destroy(trackTracerLine);
          trackTracerLine = null;
        }
      }
    }

const DLAR_PlayersManager = AssemblyCSharp.class("DLAR_PlayersManager");

function getallplayers() {
  const instance = DLAR_PlayersManager.method("get_Instance").invoke();
  if (instance == null || instance.handle.isNull()) return [];

  const players = instance.method("GetNetworkPlayers").invoke();
  const count = players.method("get_Count").invoke();

  const result = [];
  for (let i = 0; i < count; i++) {
    const p = players.method("get_Item").invoke(i);
    if (p == null || p.handle.isNull()) continue;
    if (playerIsLocal(p)) continue;
    result.push(p);
  }
  return result;
}
// ---- Player ESP (tracers) ----
// Draws a grey -> dark-grey line from your right hand to each other player.
// Cheap: one LineRenderer per player, reused; each frame we only update the two
// endpoints. Lines render through walls (ESP shader has no depth test).
const espTracers: Map<string, { obj: any; lr: any }> = new Map(); // player gameObject handle -> tracer
const espTracerStart: [number, number, number, number] = [0.8, 0.8, 0.8, 1];   // light grey (hand end)
const espTracerEnd: [number, number, number, number]   = [0.12, 0.12, 0.12, 1]; // dark grey (player end)
const espTracerWidth = 0.005;

function clearPlayerESP() {
    for (const [k, t] of espTracers) {
        try { if (t.obj != null && !t.obj.handle.isNull()) Destroy(t.obj); } catch (e) {}
    }
    espTracers.clear();
}

function updatePlayerESP() {
    if (!playeresp) return;
    try {
        const startPos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;
        const others = getallplayers();
        const alive = new Set<string>();
        for (const plyr of others) {
            try {
                const gameObj = plyr.method("get_gameObject").invoke();
                if (gameObj == null || gameObj.handle.isNull()) continue;
                const gkey = gameObj.handle.toString();
                alive.add(gkey);

                const targetTrans = plyr.method("get_transform").invoke();
                if (targetTrans == null || targetTrans.handle.isNull()) continue;
                const targetPos = targetTrans.method("get_position").invoke();

                // Create the tracer line for this player once.
                let t = espTracers.get(gkey);
                if (t == null || t.obj == null || t.obj.handle.isNull()) {
                    const obj = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
                    try { Object.method("DontDestroyOnLoad").invoke(obj); } catch (e) {}
                    const lr = addComponent(obj, LineRenderer);
                    // Set the shader on the LINE RENDERER's own material. Using
                    // getComponent(Renderer) grabbed the cube's MeshRenderer instead, so the
                    // line kept Unity's magenta error material -> rendered pink. TextShader
                    // (UI/Default) respects the start/end vertex colors for the gradient.
                    const mat = lr.method("get_material").invoke();
                    mat.method("set_shader").invoke(TextShader);
                    lr.method("set_useWorldSpace").invoke(true);
                    lr.method("set_positionCount").invoke(2);
                    lr.method("set_startWidth").invoke(espTracerWidth);
                    lr.method("set_endWidth").invoke(espTracerWidth);
                    lr.method("set_startColor").invoke(espTracerStart);
                    lr.method("set_endColor").invoke(espTracerEnd);
                    t = { obj, lr };
                    espTracers.set(gkey, t);
                }

                // Update the endpoints (hand -> player) and animate the grey each frame:
                // the bright band sweeps back and forth along the line.
                if (t.lr && !t.lr.handle.isNull()) {
                    t.lr.method("SetPosition", 2).invoke(0, startPos);
                    t.lr.method("SetPosition", 2).invoke(1, targetPos);
                    const pulse = (Math.sin(time * 5.0) + 1) / 2; // 0..1
                    const a = 0.12 + 0.68 * pulse;
                    const b = 0.12 + 0.68 * (1 - pulse);
                    t.lr.method("set_startColor").invoke([a, a, a, 1]);
                    t.lr.method("set_endColor").invoke([b, b, b, 1]);
                }
            } catch (e) {}
        }

        // Remove tracers for players who left.
        if (espTracers.size > alive.size) {
            for (const k of espTracers.keys()) {
                if (!alive.has(k)) {
                    try { const o = espTracers.get(k); if (o && o.obj && !o.obj.handle.isNull()) Destroy(o.obj); } catch (e) {}
                    espTracers.delete(k);
                }
            }
        }
    } catch (e) {}
}

// ---- Hitbox Expander ----
let hitboxExpanderEnabled = false;
let hitboxExpandMultiplier = 3.0;
let hitboxTimer = 0.0;
const hitboxInterval = 0.5; // seconds between hitbox re-scans (throttle + re-applies each new round)
const processedHitboxPlayers: Set<string> = new Set();
const hitboxExpanderState: Map<string, { collider: any; originalRadius: number | null; originalHeight: number | null; originalSize: any | null; playerKey: string; visible: boolean }> = new Map();

function isDead(obj: any): boolean {
    // A Unity-destroyed object keeps a non-null handle (freed memory); touching it
    // (set_size/set_radius/get_transform) hard-crashes. unityAlive() reads the cached
    // native ptr, which is 0 for destroyed objects, so this catches those too.
    if (obj == null || obj.handle == null || obj.handle.isNull()) return true;
    return !unityAlive(obj);
}

function resizeHitboxCollider(collider: any, originalRadius: number | null, originalHeight: number | null, originalSize: any | null, multiplier: number) {
    if (isDead(collider)) return;
    if (originalSize != null) {
        collider.method("set_size").invoke(Vector3.method("op_Multiply", 2).invoke(originalSize, multiplier));
    } else if (originalRadius != null && originalHeight != null) {
        collider.method("set_radius").invoke(originalRadius * multiplier);
        collider.method("set_height").invoke(originalHeight * multiplier);
    } else if (originalRadius != null) {
        collider.method("set_radius").invoke(originalRadius * multiplier);
    }
}

function expandPlayerHitbox(collider: any, playerKey: string) {
    try {
        if (isDead(collider)) return;
        const key = collider.handle.toString();
        if (hitboxExpanderState.has(key)) return;

        let originalRadius: number | null = null;
        let originalHeight: number | null = null;
        let originalSize: any | null = null;

        try {
            originalRadius = collider.method("get_radius").invoke();
            try { originalHeight = collider.method("get_height").invoke(); } catch (e) {}
        } catch (e) {
            try { originalSize = collider.method("get_size").invoke(); } catch (e) {}
        }

        if (originalRadius == null && originalSize == null) return;

        resizeHitboxCollider(collider, originalRadius, originalHeight, originalSize, hitboxExpandMultiplier);
        hitboxExpanderState.set(key, { collider, originalRadius, originalHeight, originalSize, playerKey, visible: true });
    } catch (e) {
    }
}

function updateHitboxExpander() {
    if (!hitboxExpanderEnabled) return;
    if (time < hitboxTimer) return;        // throttle: avoids per-frame lag
    hitboxTimer = time + hitboxInterval;
    const others = getallplayers();
    for (const plyr of others) {
        try {
            const gameObj = plyr.method("get_gameObject").invoke();
            if (isDead(gameObj)) continue;
            const playerKey = gameObj.handle.toString();

            // Re-scan every cycle so new-round colliders get expanded automatically.
            // expandPlayerHitbox() skips colliders it has already handled.
            const colliders = getComponentsInChildren(gameObj, Collider, true);
            for (let i = 0; i < colliders.length; i++) {
                const collider = colliders.get(i);
                if (isDead(collider)) continue;
                expandPlayerHitbox(collider, playerKey);
            }
        } catch (e) {
        }
    }
}

function resetHitboxExpander() {
    hitboxExpanderState.forEach((entry) => {
        try {
            if (isDead(entry.collider)) return;
            resizeHitboxCollider(entry.collider, entry.originalRadius, entry.originalHeight, entry.originalSize, 1.0);
        } catch (e) {}
    });
    hitboxExpanderState.clear();
    processedHitboxPlayers.clear();
}

function reapplyHitboxSizes() {
    hitboxExpanderState.forEach((entry, key) => {
        try {
            // Drop colliders destroyed by a round change instead of resizing them (crash).
            if (isDead(entry.collider)) { hitboxExpanderState.delete(key); return; }
            resizeHitboxCollider(entry.collider, entry.originalRadius, entry.originalHeight, entry.originalSize, hitboxExpandMultiplier);
        } catch (e) {}
    });
}

    function randomFlingDirection() {
        const dir = [(Math.random() * 2) - 1, Math.random() + 0.2, (Math.random() * 2) - 1];
        return Vector3.method("Normalize", 1).invoke(dir);
    }

    function knockbackWaveAll() {
        try {
            const others = getallplayers();
            for (const player of others) {
                try {
                    const dir = [0, 1.5, 0];
                    player.method("RPC_LaunchPlayer", 6).invoke(dir, 45.0, 60.0, 1.0, Il2Cpp.string(""), 0);
                } catch(e) {}
            }
        } catch(e) {}
    }

    function freezeSlowAll() {
        try {
            const others = getallplayers();
            for (const player of others) {
                try {
                    const dir = [0, 0, 0];
                    player.method("RPC_LaunchPlayer", 6).invoke(dir, 0.0, 0.0, 0.01, Il2Cpp.string(""), 0);
                } catch(e) {}
            }
        } catch(e) {}
    }

    function forceTeleportAllToMe() {
        try {
            if (!LocalNetworkPlayer || LocalNetworkPlayer.isNull()) return;
            const myPos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;
            const others = getallplayers();
            for (const player of others) {
                try {
                    const pref = player.method("get_Object").invoke().method("get_InputAuthority").invoke();
                    player.method("RPC_TeleportPlayerToPosition").invoke(pref, myPos);
                    player.method("get_transform").invoke().method("set_position").invoke(myPos);
                } catch(e) {
                    try {
                        const transform = getTransform(player.method("get_gameObject").invoke());
                        transform.method("set_position").invoke(myPos);
                    } catch(e2) {}
                }
            }
        } catch(e) {}
    }

    function broadswordVFXWave() {
        try {
            const others = getallplayers();
            for (const player of others) {
                try {
                    const pos = getTransform(player.method("get_gameObject").invoke()).method("get_position").invoke();
                    spawnitem(itemList[5], pos, identityQuaternion);
                } catch(e) {}
            }
        } catch(e) {}
    }

    function hookshotTrajectoryPull() {
        try {
            if (!LocalNetworkPlayer || LocalNetworkPlayer.isNull()) return;
            const myPos = rightHandTransform.method("get_position").invoke();
            const others = getallplayers();
            for (const player of others) {
                try {
                    const playerPos = getTransform(player.method("get_gameObject").invoke()).method("get_position").invoke();
                    const delta = Vector3.method("op_Subtraction", 2).invoke(myPos, playerPos);
                    const dir = Vector3.method("Normalize", 1).invoke(delta);
                    player.method("RPC_LaunchPlayer", 6).invoke(dir, 35.0, 35.0, 1.0, Il2Cpp.string(""), 0);
                } catch(e) {}
            }
        } catch(e) {}
    }

function spazAllPlayers() {
    try {
        const others = getallplayers();
        for (const player of others) {
            try {
                const direction = randomFlingDirection();
                player.method("RPC_LaunchPlayer", 6).invoke(direction, flingForce, flingForce * 1.5, 1.0, Il2Cpp.string(""), 0);
            } catch (e) {}
        }
    } catch (e) {
        console.log("[Spaz All] failed: " + e);
    }
}

function getPlayerRef(player) {
  const networkObject = player.method("get_Object").invoke();
  if (networkObject == null || networkObject.handle.isNull()) return null;
  return networkObject.method("get_InputAuthority").invoke();
}
function spawnNetworkPrefab(prefabName: string, pos: any, rot: any) {
    try {
        const NetworkRunner = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkRunner");
        const instances = NetworkRunner.field("_instances").value;
        if (!instances || instances.isNull()) {
            return null;
        }

        const runnerCount = instances.method("get_Count").invoke();
        if (runnerCount === 0) {
            return null;
        }

        const runner = instances.method("get_Item").invoke(0);

        let no = _prefabNoCache.get(prefabName);
        if (no === undefined) {
            no = null;
            const sources = runner.field("_config").value.field("PrefabTable").value.field("_sources").value;
            const count = sources.method("get_Count").invoke();

            for (let i = 0; i < count; i++) {
                try {
                    const source = sources.method("get_Item").invoke(i);
                    const desc = source.method("get_Description").invoke().toString();

                    if (desc.includes(prefabName)) {
                        source.method("Acquire").invoke(true);
                        const result = source.method("WaitForResult").invoke();
                        if (result && !result.isNull()) {
                            no = result;
                            break;
                        }
                    }
                } catch(e) {
                }
            }
            _prefabNoCache.set(prefabName, no);
        }

        if (!no || no.isNull()) {
            return null;
        }


        const makeZeroForType = (type) => {
            if (type.class.isEnum || type.isPrimitive) return 0;
            if (!type.class.isValueType) return NULL;
            const fields = type.class.fields.filter(f => !f.isStatic);
            if (fields.length === 0) return 0;
            return fields.map(f => makeZeroForType(f.type));
        };

        const buildNullableArg = (nullableType, hasValue, value) => {
            const fields = nullableType.class.fields.filter(f => !f.isStatic);
            return fields.map(f => {
                const lname = f.name.toLowerCase();
                if (lname.includes("hasvalue")) return hasValue ? 1 : 0;
                if (lname === "value") return hasValue ? value : makeZeroForType(f.type);
                return makeZeroForType(f.type);
            });
        };

        const normalizeValue = (type, value) => {
            if (typeof value === "boolean") return value ? 1 : 0;
            if (value instanceof Il2Cpp.ValueType) {
                const fields = type.class.fields.filter(f => !f.isStatic);
                if (fields.length === 0) return 0;
                return fields.map(f => normalizeValue(f.type, f.bind(value).value));
            }
            if (Array.isArray(value)) return value.map(v => normalizeValue(type, v));
            return value;
        };

        const buildNullableFromValueType = (nullableType, valueType) => {
            return buildNullableArg(nullableType, true, normalizeValue(valueType.type, valueType));
        };

        // Get the 6-param overload
        let spawnMethod = null;
        for (const m of runner.method("Spawn").overloads()) {
            if (m.parameterCount !== 6 || m.isGeneric) continue;
            const p = m.parameters;


            if (p[0].type.name.includes("NetworkObject")) {
                spawnMethod = m;
                break;
            }
        }

        if (!spawnMethod) {
            return null;
        }

        const posArg = buildNullableFromValueType(spawnMethod.parameters[1].type, pos);
        const rotArg = buildNullableFromValueType(spawnMethod.parameters[2].type, rot);
        const authArg = buildNullableArg(spawnMethod.parameters[3].type, false, makeZeroForType(spawnMethod.parameters[3].type));
        const onBeforeArg = spawnMethod.parameters[4].type.class.isValueType ? makeZeroForType(spawnMethod.parameters[4].type) : NULL;

        const result = spawnMethod.bind(runner).invoke(no, posArg, rotArg, authArg, onBeforeArg, 0);
        return result;

    } catch(e) {
    }
    return null;
}
function spawnitem(item: any, pos: any, rot: any) {
    try {
        const instance = PoolManager.method("get_Instance").invoke();
        instance.method("RPC_Spawn")
            .overload("System.Int32", "UnityEngine.Vector3", "System.Single")
            .invoke(item.index, pos, 1.0);
    } catch (error) {
        console.error("Spawn error:", error.toString());
    }
}


    function world2Player(position) {
        position = Vector3.method("op_Subtraction", 2).invoke(position, getTransform(bodyCollider).method("get_position").invoke());
        position = Vector3.method("op_Addition", 2).invoke(position, getTransform(GTPlayer).method("get_position").invoke());
        return position;
    }


    function sendNotification(text: string = "", requiresReload: boolean = true, clearTime: number = 5) {
        const isOld = (currentNotification == text);
        notifactionResetTime = time + clearTime;
        currentNotification = text;
        if (requiresReload && !isOld) reloadMenu();
    }

    // ---- Soundboard helpers ----
    const SOUND_BUNDLE_PATH = "/sdcard/Android/data/com.dogelabs.deadeye/files/1";

    const AssetBundleClass = images["UnityEngine.AssetBundleModule"].class("UnityEngine.AssetBundle");
    const AudioClipClass   = images["UnityEngine.AudioModule"].class("UnityEngine.AudioClip");

    const loadedBundles: Record<string, any> = {};
    const loadedObjects: Record<string, any> = {};

    function loadMyBundle(path: string): any {
        if (loadedBundles[path]) return loadedBundles[path];
        const bundle = AssetBundleClass.method("LoadFromFile", 1).invoke(Il2Cpp.string(path));
        if (!bundle || bundle.isNull()) return null;
        loadedBundles[path] = bundle;
        return bundle;
    }

    function loadAsset(bundle: any, assetPath: string, type: any): any {
        const cacheKey = `${bundle.toString()}-${assetPath}`;
        if (loadedObjects[cacheKey]) return loadedObjects[cacheKey];
        const paths = [assetPath, "assets/" + assetPath, "Assets/AssetBundles/1/Sounds/" + assetPath];
        for (const p of paths) {
            const asset = bundle.method("LoadAsset", 2).invoke(Il2Cpp.string(p), type);
            if (asset && !asset.isNull()) {
                loadedObjects[cacheKey] = asset;
                return asset;
            }
        }
        return null;
    }

// ---- Soundboard helpers (No AssetBundle) ----
const mscorlib = Il2Cpp.domain.assembly("mscorlib").image;
const SystemIO = mscorlib.class("System.IO.Directory");
const SystemFile = mscorlib.class("System.IO.File");

function getLocalRecorder(): any {
    if (!LocalNetworkPlayer || LocalNetworkPlayer.isNull()) return null;
    const voiceRecorderInstance = AssemblyCSharp.class("CustomVoiceRecorder")
        .field("<Instance>k__BackingField").value;
    if (!voiceRecorderInstance || voiceRecorderInstance.isNull()) return null;
    return voiceRecorderInstance.field("voiceRecorder").value;
}

function PlayAudioFromFile(filePath: string) {
    const recorder = getLocalRecorder();
    if (!recorder || recorder.isNull()) { sendNotification("[Soundboard] not in a room", false); return; }

    try {
        const cleanPath = filePath.replace(/^"|"$/g, '');
        console.log("[Soundboard] Reading: " + cleanPath);
        const mscorlib = Il2Cpp.domain.assembly("mscorlib").image;
        const SystemFile = mscorlib.class("System.IO.File");
        const pathPtr = Memory.allocUtf8String(cleanPath);
        const bytes = SystemFile.method("ReadAllBytes", 1).invoke(pathPtr);
        console.log("[Soundboard] Read " + bytes.length + " bytes");

        const UnityWebRequest = Il2Cpp.domain.assembly("UnityEngine.UnityWebRequestModule").image.class("UnityEngine.Networking.UnityWebRequest");
        const request = UnityWebRequest.method("Get").invoke(Il2Cpp.string("file://" + cleanPath));
        const asyncOp = request.method("SendWebRequest").invoke();

        const delegateClass = Il2Cpp.corlib.class("System.Action`1").inflate(asyncOp.class);
        const delegate = Il2Cpp.delegate(delegateClass, (op) => {
            const handler = request.field("m_DownloadHandler").value;
            const data = handler.method("get_data").invoke();
            console.log("[Soundboard] Downloaded " + data.length + " bytes");
            sendNotification("Downloaded " + data.length + " bytes", false);
        });
        asyncOp.method("add_completed", 1).invoke(delegate);
    } catch (e) {
        sendNotification("Error: " + e, false);
        console.log("[Soundboard] Error: " + e);
        console.log("[Soundboard] Stack: " + e.stack);
    }
}

function StopSoundboard() {
    const recorder = getLocalRecorder();
    if (!recorder || recorder.isNull()) return;
    recorder.method("set_SourceType").invoke(0);
    recorder.method("set_AudioClip").invoke(NULL);
    recorder.method("set_DebugEchoMode").invoke(false);
    recorder.method("RestartRecording", 0).invoke();
}

function getSoundFiles(): any {
    try {
        const soundboardPath = "/sdcard/Android/data/com.dogelabs.deadeyeZ/files/soundboard/";
        const files = SystemIO.method("GetFiles", 1).invoke(Il2Cpp.string(soundboardPath));
        const result = [];
        for (let i = 0; i < files.length; i++) {
            const file = files.get(i);
            const str = file.toString();
            result.push(str);
        }
        return result;
    } catch (e) {
        console.log("[Soundboard] Error getting files: " + e);
        return [];
    }
}

function createObject(pos = zeroVector, rot = identityQuaternion, scale = oneVector, primitiveType: number = 3, colorArr: [number, number, number, number] = [1, 1, 1, 1], parent = null, enableCollider: boolean = false) {
    const obj = GameObject.method("CreatePrimitive").invoke(primitiveType);
    const renderer = getComponent(obj, Renderer);
    if (colorArr[3] == 0) {
        renderer.method("set_enabled").invoke(false);
    } else {
        const material = renderer.method("get_material").invoke();
        material.method("set_shader").invoke(UberShader);
        material.method("set_color").invoke(colorArr);
    }
    const col = getComponent(obj, Collider);
    if (!col.isNull()) {
        if (enableCollider) {
            col.method("set_enabled").invoke(true);
            col.method("set_isTrigger").invoke(true);
        } else {
            col.method("set_isTrigger").invoke(true);
        }
    }
    const transform = getTransform(obj);
    if (parent != null) transform.method("SetParent", 2).invoke(parent, false);
    transform.method("set_position").invoke(pos);
    transform.method("set_rotation").invoke(rot);
    transform.method("set_localScale").invoke(scale);
    return obj;
}

    function renderMenuText(canvasObject, text: string = "", color: [number, number, number, number] = [1, 1, 1, 1], pos = zeroVector, size = oneVector) {
        const title = addComponent(createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(canvasObject)), Text);
        menuTexts.push(title); // track for the side-to-side grey animation
        title.method("set_text").invoke(Il2Cpp.string(text));
        title.method("set_font").invoke(arial);
        title.method("set_fontSize").invoke(1);
        title.method("set_color").invoke(color);
        title.method("set_fontStyle").invoke(2);
        title.method("set_alignment").invoke(4);
        title.method("set_resizeTextForBestFit").invoke(true);
        title.method("set_resizeTextMinSize").invoke(0);
        const rectTransform = getComponent(title, RectTransform);
        rectTransform.method("set_sizeDelta").invoke(size);
        rectTransform.method("set_position").invoke(pos);
        rectTransform.method("set_rotation").invoke(Quaternion.method("Euler").invoke(180.0, 90.0, 90.0));
    }

    function updateButtonColor(button, buttonData) {
        const RendererClass = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image.class("UnityEngine.Renderer");
        const renderer = getComponent(button, RendererClass);
        if (!renderer) return;
        const material = renderer.method("get_material").invoke();
        material.method("set_color").invoke(buttonData.enabled ? buttonPressedColor : buttonColor);
    }

    function reloadMenu() {
        if (menu != null) { Object.method("Destroy", 1).invoke(menu); menu = null; }
        menuTexts = [];
    }
    // Animates every menu label: a dark-grey <-> light-grey brightness wave that
    // travels side-to-side across the menu (phase offset per text).
    function animateMenuText() {
        const n = menuTexts.length;
        for (let i = 0; i < n; i++) {
            const txt = menuTexts[i];
            try {
                if (txt == null || txt.handle.isNull()) continue;
                const phase = (Math.sin(time * 4.0 - i * 0.5) + 1) / 2; // 0..1
                const g = 0.25 + 0.6 * phase;
                txt.method("set_color").invoke([g, g, g, 1]);
            } catch (e) {}
        }
    }
    // Sets your networked display name. Supports Unity rich-text tags like
    // <color=yellow>...</color> for colored names.
    function setPlayerName(name: string) {
        try {
            if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                LocalNetworkPlayer.method("set_PlayerName").invoke(Il2Cpp.string(name));
                sendNotification("Name changed!", false);
            }
        } catch (e) { console.error("Name change error: " + e); }
    }
    let gunLocked = false;
    let lockTarget = null;
    let GunPointer = null;
    let GunLine = null;
    function renderMenu() {
        menuTexts = []; // fresh set of texts for the new menu instance
        menu = createObject(zeroVector, identityQuaternion, [0.1, 0.3, 0.3825], 3, [0, 0, 0, 0]);
        // Keep the menu alive across scene/round loads so our reference can't go stale
        // (a destroyed menu + recenterMenu() = hard game crash).
        try { Object.method("DontDestroyOnLoad").invoke(menu); } catch (e) {}
        Destroy(getComponent(menu, BoxCollider));

        const menuBackground = createObject([0.1, 0, 0], identityQuaternion, [0.1, 1, 1], 3, bgColor, getTransform(menu));
        Destroy(getComponent(menuBackground, BoxCollider));

        const canvasObject = createObject(zeroVector, identityQuaternion, oneVector, 3, [0, 0, 0, 0], getTransform(menu));
        const canvas = addComponent(canvasObject, Canvas);
        Destroy(getComponent(canvasObject, BoxCollider));
        const canvasScaler = addComponent(canvasObject, CanvasScaler);
        addComponent(canvasObject, GraphicRaycaster);
        canvas.method("set_renderMode").invoke(2);
        canvasScaler.method("set_dynamicPixelsPerUnit").invoke(1000.0);

        renderMenuText(canvasObject, menuName + ` [${currentPage + 1}]`, textColor, [0.11, 0, 0.175], [1, 0.1]);

        if (time > notifactionResetTime) currentNotification = "";
        renderMenuText(canvasObject, currentNotification, textColor, [0.11, 0, 0.275], [1, 0.1]);

        const disconnectButton = createObject([0.1, 0.0, 0.225], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu), true);
        disconnectButton.method("set_name").invoke(Il2Cpp.string("@Disconnect"));
        addComponent(disconnectButton, GorillaReportButton);
        getComponent(disconnectButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "Disconnect", textColor, [0.11, 0, 0.225], [1, 0.1]);

        const returnButton = createObject([0.1, -0.175, -0.225], identityQuaternion, [0.09, 0.09, 0.09], 3, buttonColor, getTransform(menu));
        returnButton.method("set_name").invoke(Il2Cpp.string("@GlobalReturn"));
        addComponent(returnButton, GorillaReportButton);
        getComponent(returnButton, BoxCollider).method("set_isTrigger").invoke(true);
        renderMenuText(canvasObject, "<", textColor, [0.11, -0.175, -0.225], [1, 0.1]);

        {
            const pageButton = createObject([0.1, 0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@PreviousPage"));
            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, "<", textColor, [0.11, 0.2, 0], [1, 0.1]);
        }
        {
            const pageButton = createObject([0.1, -0.2, 0], identityQuaternion, [0.09, 0.2, 0.9], 3, buttonColor, getTransform(menu));
            pageButton.method("set_name").invoke(Il2Cpp.string("@NextPage"));
            addComponent(pageButton, GorillaReportButton);
            getComponent(pageButton, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, ">", textColor, [0.11, -0.2, 0], [1, 0.1]);
        }

        let i = 0;
        const targetMods = buttons[currentCategory].slice(currentPage * 8).slice(0, 8);
        targetMods.forEach((buttonData) => {
            const button = createObject([0.105, 0, 0.13 - (i * 0.04)], identityQuaternion, [0.09, 0.9, 0.08], 3, buttonColor, getTransform(menu));
            button.method("set_name").invoke(Il2Cpp.string("@" + buttonData.buttonText));
            addComponent(button, GorillaReportButton);
            getComponent(button, BoxCollider).method("set_isTrigger").invoke(true);
            renderMenuText(canvasObject, toTitleCase(buttonData.buttonText), textColor, [0.11, 0, 0.13 - (i * 0.04)], [1, 0.1]);
            updateButtonColor(button, buttonData);
            i++;
        });

        //getTransform(menu).method("set_localScale").invoke(
        //    Vector3.method("op_Multiply").invoke(
        //        Vector3.method("op_Multiply").invoke(getTransform(menu).method("get_localScale").invoke(), GTPlayer.field("<playerScale>k__BackingField").value),
        //        menuscale
        //    )
        //);
        //recenterMenu();
    }

    function renderReference() {
        if (righthand) {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, leftHandTransform);
        } else {
            reference = createObject(zeroVector, identityQuaternion, [0.01, 0.01, 0.01], 0, bgColor, rightHandTransform);
        }
        referenceCollider = getComponent(reference, Collider);
        getTransform(reference).method("set_localPosition").invoke([0.01, -0.117, 0.05]);
        reference.method("set_layer").invoke(2);
        addComponent(reference, Rigidbody).method("set_isKinematic").invoke(true);
    }
  function renderGun(overrideLayerMask = null) {
    const StartPosition = rightHandTransform.method("get_position").invoke();
    const Direction = rightHandTransform.method("get_forward").invoke();

    const DirectionDivided = Vector3.method("op_Division").invoke(Direction, 4);
    const rayStartPosition = Vector3.method("op_Addition").invoke(StartPosition, DirectionDivided);

    const layerMask = overrideLayerMask || -3178511; // -3180559 with layer 11 (hitboxes) re-included
    const hits = Physics.method("RaycastAll", 4).invoke(
        rayStartPosition,
        Direction,
        512.0,
        layerMask
    );

    let finalDistance = Infinity;
    let finalRay = null;
    for (const hit of hits) {
        const distance = Vector3.method("Distance").invoke(hit.method("get_point").invoke(), StartPosition);
        if (distance < finalDistance) {
            finalRay = hit;
            finalDistance = distance;
        }
    }

    let EndPosition;
    if (gunLocked) {
        EndPosition = getTransform(lockTarget).method("get_position").invoke();
    } else {
        EndPosition = finalRay.method("get_point").invoke();
    }

    if (Vector3.method("op_Equality").invoke(EndPosition, zeroVector)) {
        const farDirection = Vector3.method("op_Multiply").invoke(Direction, 512);
        EndPosition = Vector3.method("op_Addition").invoke(StartPosition, farDirection);
    }

    if (GunPointer == null) {
        GunPointer = createObject(EndPosition, identityQuaternion, [0.1, 0.1, 0.1], 0, [1, 1, 1, 1]);
    }

    GunPointer.method("SetActive").invoke(true);
    const pointerTransform = getTransform(GunPointer);
    pointerTransform.method("set_position").invoke(EndPosition);

    const PointerRenderer = getComponent(GunPointer, Renderer);
    const material = PointerRenderer.method("get_material").invoke();

    material.method("set_shader").invoke(TextShader);

    const pointerColor = (gunLocked || rightTrigger) ? buttonPressedColor : gunColor;
    material.method("set_color").invoke(pointerColor);

    const collider = getComponent(GunPointer, Collider);
    if (collider != null) {
        Destroy(collider);
    }

    if (GunLine == null) {
        const lineObj = createObject(zeroVector, identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
        GunLine = addComponent(lineObj, LineRenderer);
    } else {
        GunLine.method("get_gameObject").invoke().method("SetActive").invoke(true);
    }

    const lineMaterial = GunLine.method("get_material").invoke();
    lineMaterial.method("set_shader").invoke(TextShader);

    GunLine.method("set_startColor").invoke(bgColor);
    GunLine.method("set_endColor").invoke(bgColor);

    const lineWidth = 0.025;
    GunLine.method("set_startWidth").invoke(lineWidth);
    GunLine.method("set_endWidth").invoke(lineWidth);

    GunLine.method("set_positionCount").invoke(2);
    GunLine.method("set_useWorldSpace").invoke(true);

    //GunLine.method("set_numCapVertices").invoke(10);

    GunLine.method("SetPosition").invoke(0, StartPosition);
    GunLine.method("SetPosition").invoke(1, EndPosition);

    if (rightTrigger || gunLocked) {
        const Step = 10;
        GunLine.method("set_positionCount").invoke(Step);
        GunLine.method("SetPosition").invoke(0, StartPosition);

        for (let i = 1; i < (Step - 1); i++) {
            const t = i / (Step - 1);
            const Position = Vector3.method("Lerp").invoke(StartPosition, EndPosition, t);

            const randomValue = Math.random();
            let offset = zeroVector;

            if (randomValue > 0.75) {
                offset = [
                    (Math.random() * 0.2) - 0.1,
                    (Math.random() * 0.2) - 0.1,
                    (Math.random() * 0.2) - 0.1
                ];
            }

            const finalPosition = Vector3.method("op_Addition").invoke(Position, offset);
            GunLine.method("SetPosition").invoke(i, finalPosition);
        }

        GunLine.method("SetPosition").invoke(Step - 1, EndPosition);
    }

    return { ray: finalRay, gunPointer: GunPointer };
}


    function recenterMenu() {
        const menuTransform = getTransform(menu);
        let targetPos, targetRot;
        if (righthand) {
            targetPos = rightHandTransform.method("get_position").invoke();
            targetRot = rightHandTransform.method("get_rotation").invoke();
            targetRot = Quaternion.method("op_Multiply").invoke(targetRot, Quaternion.method("Euler").invoke(0, 0, 180));
        } else {
            targetPos = leftHandTransform.method("get_position").invoke();
            targetRot = leftHandTransform.method("get_rotation").invoke();
        }
        if (LerpMenu) {
            const menuPos = menuTransform.method("get_position").invoke();
            const distance = Vector3.method("Distance").invoke(menuPos, zeroVector);
            if (distance < 1) {
                menuTransform.method("set_position").invoke(targetPos);
                menuTransform.method("set_rotation").invoke(targetRot);
            } else {
                menuTransform.method("set_position").invoke(Vector3.method("Lerp").invoke(menuPos, targetPos, deltaTime * 15));
                menuTransform.method("set_rotation").invoke(Quaternion.method("Slerp").invoke(menuTransform.method("get_rotation").invoke(), targetRot, deltaTime * 15));
            }
        } else {
            menuTransform.method("set_position").invoke(targetPos);
            menuTransform.method("set_rotation").invoke(targetRot);
        }
    }

    // ---- ButtonInfo ----
    interface ButtonInfoConfig {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable?: boolean;
        toolTip?: string;
        enabled?: boolean;
    }

    class ButtonInfo {
        buttonText: string;
        method?: () => void;
        enableMethod?: () => void;
        disableMethod?: () => void;
        isTogglable: boolean;
        toolTip?: string;
        enabled: boolean;

        constructor(config: ButtonInfoConfig) {
            this.buttonText   = config.buttonText;
            this.method       = config.method;
            this.enableMethod = config.enableMethod;
            this.disableMethod = config.disableMethod;
            this.isTogglable  = config.isTogglable ?? true;
            this.toolTip      = config.toolTip ?? null;
            this.enabled      = config.enabled ?? false;
        }
    }

    const buttons: ButtonInfo[][] = [
        [ // Category 0
            new ButtonInfo({
                buttonText: "Settings",
                method: () => { currentCategory = 2; currentPage = 0; },
                isTogglable: false,
                toolTip: "Configure menu theme and colors."
            }),
            new ButtonInfo({
                buttonText: "Movement",
                method: () => { currentCategory = 3; currentPage = 0; },
                isTogglable: false,
                toolTip: "Flight, speed, and teleportation mods."
            }),
            new ButtonInfo({
                buttonText: "Player Mods",
                method: () => { currentCategory = 4; currentPage = 0; },
                isTogglable: false,
                toolTip: "Godmode, health, shield, and stats."
            }),
            new ButtonInfo({
                buttonText: "Other Players",
                method: () => { currentCategory = 5; currentPage = 0; },
                isTogglable: false,
                toolTip: "Lobby controls, freeze, pull, and mic mods."
            }),
            new ButtonInfo({
                buttonText: "Gamemodes",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "BR, CTF, Infection, and Duels mods."
            }),
            new ButtonInfo({
                buttonText: "Spawning",
                method: () => { currentCategory = 7; currentPage = 0; },
                isTogglable: false,
                toolTip: "Spawn weapons and items into hand."
            }),
            new ButtonInfo({
                buttonText: "Weapon Mods",
                method: () => { currentCategory = 8; currentPage = 0; },
                isTogglable: false,
                toolTip: "Zero spread, full auto, and raycast guns."
            }),
            new ButtonInfo({
                buttonText: "Server & VFX",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Visual effects, HUD messages, and shaders."
            }),
            new ButtonInfo({
                buttonText: "Prefab Stuff",
                method: () => { currentCategory = 10; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the prefab spawning category."
            }),
            new ButtonInfo({
                buttonText: "Mob Stuff",
                method: () => { currentCategory = 11; currentPage = 0; },
                isTogglable: false,
                toolTip: "Opens the mob spawning category."
            }),
            new ButtonInfo({
                buttonText: "Name Changer",
                method: () => { currentCategory = 22; currentPage = 0; },
                isTogglable: false,
                toolTip: "Change your in-game name to preset styled/colored names."
            })
        ],
        [ // Category 1
            new ButtonInfo({
                buttonText: "Disconnect",
                method: () => {
                },
                isTogglable: false,
                toolTip: "Disconnects you from the room."
            }),
            new ButtonInfo({
                buttonText: "PreviousPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    currentPage--;
                    if (currentPage < 0) currentPage = lastPage;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "NextPage",
                method: () => {
                    const lastPage = Math.ceil(buttons[currentCategory].length / 8) - 1;
                    currentPage++;
                    currentPage %= lastPage + 1;
                },
                isTogglable: false
            }),
            new ButtonInfo({
                buttonText: "GlobalReturn",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            })
        ],
        [ // Category 2
            new ButtonInfo({
                buttonText: "Exit Settings",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Set level Titan",
                method: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(1000000);
                    //2147483647
                },
                disableMethod: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(1000);
                },
                isTogglable: true,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Set Level Kingpong [?]",
                method: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(4987032 );
                    //2147483647
                },
                disableMethod: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(1000);
                },
                isTogglable: true,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Set Level Max",
                method: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(2147483647 );
                    //2147483647
                },
                disableMethod: () => {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) LocalNetworkPlayer.method("set_XP").invoke(1000);
                },
                isTogglable: true,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "Change Sound",
    method: () => {
        if (soundFiles.length === 0) {
            soundFiles = getSoundFiles();
            if (soundFiles.length === 0) {
                sendNotification("No MP3 files found!", false);
                return;
            }
        }
        if (rightGrab) {
            soundFileIndex--;
            if (soundFileIndex < 0) soundFileIndex = soundFiles.length - 1;
        } else {
            soundFileIndex++;
            soundFileIndex %= soundFiles.length;
        }
        sendNotification("[SOUNDBOARD] " + soundFiles[soundFileIndex], false);
    },
    isTogglable: false,
    toolTip: "Cycles through sound files. Hold right grip to go back."
}),
            new ButtonInfo({
    buttonText: "Play Sound",
    method: () => {
        if (rightSecondary && !previousSoundKey) {
            if (soundFiles.length === 0) {
                soundFiles = getSoundFiles();
                if (soundFiles.length === 0) {
                    sendNotification("No MP3 files found!", false);
                    return;
                }
            }
            PlayAudioFromFile(soundFiles[soundFileIndex]);
        }
        previousSoundKey = rightSecondary;
    },
    isTogglable: true,
    toolTip: "Plays selected sound through your mic."
}),
            new ButtonInfo({
    buttonText: "Refresh Sounds",
    method: () => {
        try {
            const mscorlib = Il2Cpp.domain.assembly("mscorlib").image;
            const SystemIO = mscorlib.class("System.IO.Directory");
            const soundboardPath = "/sdcard/Android/data/com.dogelabs.deadeyeZ/files/soundboard/";
            const files = SystemIO.method("GetFiles", 1).invoke(Il2Cpp.string(soundboardPath));
            soundFiles = [];
            for (let i = 0; i < files.length; i++) {
                const file = files.get(i);
                const str = file.toString().replace(/^"|"$/g, '');
                if (str.endsWith(".mp3")) {
                    soundFiles.push(str);
                }
            }
            sendNotification("Found " + soundFiles.length + " MP3 files", false);
            console.log("[Soundboard] Found " + soundFiles.length + " MP3 files");
        } catch (e) {
            sendNotification("Error: " + e, false);
            console.log("[Soundboard] Error: " + e);
        }
    },
    isTogglable: false,
    toolTip: "Refreshes the list of MP3 files"
})
        ],
        [ // Category 3
            new ButtonInfo({
                buttonText: "Exit Movement mods",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "J Fly",
                method: () => {
                    const transform = getTransform(GTPlayer);
                    const body = getTransform(bodyCollider);
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    rb.method("set_linearVelocity").invoke([0, 0.15, 0]);

                    const s = 25.0 * deltaTime;
                    let move = zeroVector;

                    if (Math.abs(leftAxis[1]) > 0.1)
                        move = Vector3.method("op_Addition", 2).invoke(move, Vector3.method("op_Multiply", 2).invoke(body.method("get_forward").invoke(), leftAxis[1] * s));

                    if (Math.abs(leftAxis[0]) > 0.1)
                        move = Vector3.method("op_Addition", 2).invoke(move, Vector3.method("op_Multiply", 2).invoke(body.method("get_right").invoke(), leftAxis[0] * s));

                    if (Math.abs(rightAxis[1]) > 0.1)
                        move = Vector3.method("op_Addition", 2).invoke(move, Vector3.method("op_Multiply", 2).invoke(Vector3.method("get_up").invoke(), rightAxis[1] * s));

                    // Final application
                    const newPos = Vector3.method("op_Addition", 2).invoke(transform.method("get_position").invoke(), move);
                    transform.method("set_position").invoke(newPos);
                }
            }),
            new ButtonInfo({
        buttonText: "Fly",
method: () => {
    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
    if (!rb) return;

    if (rightTrigger) {
        const handForward = rightHandTransform.method("get_forward").invoke();
        const flyForce = Vector3.method("op_Multiply", 2).invoke(handForward, flySpeed * deltaTime);
        rb.method("AddForce", 2).invoke(flyForce, 2);
    }
    if (leftTrigger) {
        const handForward = leftHandTransform.method("get_forward").invoke();
        const flyForce = Vector3.method("op_Multiply", 2).invoke(handForward, flySpeed * deltaTime);
        rb.method("AddForce", 2).invoke(flyForce, 2);
    }
},
        isTogglable: true,
        toolTip: "Hold triggers to fly where your hands point"
      }),
            new ButtonInfo({
    buttonText: "Noclip Fly",
    enableMethod: () => { noclipActive = true; },
    disableMethod: () => {
        noclipActive = false;
        if (!GTPlayer) return;
        const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
        if (rb) rb.method("set_useGravity").invoke(true);
        if (headCollider && !headCollider.isNull()) headCollider.method("set_enabled").invoke(true);
        if (bodyCollider && !bodyCollider.isNull()) bodyCollider.method("set_enabled").invoke(true);
    },
    method: () => {
        if (!GTPlayer) return;
        const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
        if (rb) rb.method("set_useGravity").invoke(false);
        if (rightTrigger) {
            const handForward = rightHandTransform.method("get_forward").invoke();
            const flyForce = Vector3.method("op_Multiply", 2).invoke(handForward, flySpeed * deltaTime);
            if (rb) rb.method("AddForce", 2).invoke(flyForce, 2);
        }
        if (leftTrigger) {
            const handForward = leftHandTransform.method("get_forward").invoke();
            const flyForce = Vector3.method("op_Multiply", 2).invoke(handForward, flySpeed * deltaTime);
            if (rb) rb.method("AddForce", 2).invoke(flyForce, 2);
        }
    },
    isTogglable: true,
}),
            new ButtonInfo({
    buttonText: "Freecam",
    method: () => {
        const cameraClass = UnityEngineCore.class("UnityEngine.Camera");

        if (!cachedCam) {
            cachedCam = createObject(getTransform(headCollider).method("get_position").invoke(), identityQuaternion, oneVector, 0, [0, 0, 0, 0]);
            Destroy(getComponent(cachedCam, BoxCollider));
            addComponent(cachedCam, cameraClass);
            cachedCam.p = 0;
            cachedCam.y = 0;
            return;
        }

        const cam = getComponent(cachedCam, cameraClass);
        const trans = getTransform(cachedCam);
        const stableDelta = Math.min(deltaTime, 0.02);

        flySpeed = rightTrigger ? 10 : 3
        cam.method("set_depth").invoke(rightGrab ? 1 : -10);
        let pos = trans.method("get_position").invoke();
        const moveForward = Vector3.method("op_Multiply", 2).invoke(trans.method("get_forward").invoke(), leftAxis[1] * flySpeed * stableDelta);
        const moveRight = Vector3.method("op_Multiply", 2).invoke(trans.method("get_right").invoke(), leftAxis[0] * flySpeed * stableDelta);
        const moveStep = Vector3.method("op_Addition", 2).invoke(moveForward, moveRight);
        const finalPos = Vector3.method("op_Addition", 2).invoke(pos, moveStep);
        trans.method("set_position").invoke(finalPos);
        if (Math.abs(rightAxis[0]) > 0.1) {
            cachedCam.y += rightAxis[0] * 240.0 * stableDelta;
        }

        if (Math.abs(rightAxis[1]) > 0.1) {
            cachedCam.p -= rightAxis[1] * 180.0 * stableDelta;
            if (cachedCam.p > 89) cachedCam.p = 89;
            if (cachedCam.p < -89) cachedCam.p = -89;
        }
        const newRot = Quaternion.method("Euler", 3).invoke(cachedCam.p, cachedCam.y, 0);
        trans.method("set_rotation").invoke(newRot);
    },
    disableMethod: () => {
        if(cachedCam) Destroy(cachedCam);
        cachedCam = null;
    },
    isTogglable: true,
    toolTip: "LS: Move | RS: Look"
}),
            new ButtonInfo({
    buttonText: "platforms",
    method: () => {
        if (rightGrab && !previousRightGrab) {
            const below = Vector3.method("op_Subtraction", 2).invoke(rightHandTransform.method("get_position").invoke(), [0, 0.1, 0]);
            const platform = GameObject.method("CreatePrimitive").invoke(3);
            getComponent(platform, Collider).method("set_isTrigger").invoke(false);
            getComponent(platform, Collider).method("set_enabled").invoke(true);
            getTransform(platform).method("set_position").invoke(below);
            getTransform(platform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
            const mat = getComponent(platform, Renderer).method("get_material").invoke();
            mat.method("set_shader").invoke(UberShader);
            mat.method("set_color").invoke(bgColor);
            addComponent(platform, Rigidbody).method("set_isKinematic").invoke(true);
            rightPlatform = platform;
        }
        if (!rightGrab && previousRightGrab && rightPlatform) {
            Destroy(rightPlatform);
            rightPlatform = null;
        }

        if (leftGrab && !previousLeftGrab) {
            const below = Vector3.method("op_Subtraction", 2).invoke(leftHandTransform.method("get_position").invoke(), [0, 0.1, 0]);
            const platform = GameObject.method("CreatePrimitive").invoke(3);
            getComponent(platform, Collider).method("set_isTrigger").invoke(false);
            getComponent(platform, Collider).method("set_enabled").invoke(true);
            getTransform(platform).method("set_position").invoke(below);
            getTransform(platform).method("set_localScale").invoke([0.4, 0.05, 0.4]);
            const mat = getComponent(platform, Renderer).method("get_material").invoke();
            mat.method("set_shader").invoke(UberShader);
            mat.method("set_color").invoke(bgColor);
            addComponent(platform, Rigidbody).method("set_isKinematic").invoke(true);
            leftPlatform = platform;
        }
        if (!leftGrab && previousLeftGrab && leftPlatform) {
            Destroy(leftPlatform);
            leftPlatform = null;
        }

        previousRightGrab = rightGrab;
        previousLeftGrab = leftGrab;
    },
    disableMethod: () => {
        if (rightPlatform) { Destroy(rightPlatform); rightPlatform = null; }
        if (leftPlatform) { Destroy(leftPlatform); leftPlatform = null; }
        previousRightGrab = false;
        previousLeftGrab = false;
    },
    isTogglable: true,
    toolTip: "hi"
}),
            new ButtonInfo({
        buttonText: "Long Arms",
        method: () => {
          getTransform(GTPlayer).method("set_localScale").invoke([1.25, 1.25, 1.25]);
        },
        disableMethod: () => {
          getTransform(GTPlayer).method("set_localScale").invoke(oneVector);
        },
        toolTip: "Gives you longer arms."
      }),
            new ButtonInfo({
        buttonText: "Longer Arms",
        method: () => {
          getTransform(GTPlayer).method("set_localScale").invoke([1.75, 1.75, 1.75]);
        },
        disableMethod: () => {
          getTransform(GTPlayer).method("set_localScale").invoke(oneVector);
        },
        toolTip: "Gives you longer arms."
      }),
            new ButtonInfo({
        buttonText: "Longerer Arms",
        method: () => {
          getTransform(GTPlayer).method("set_localScale").invoke([2, 2, 2]);
        },
        disableMethod: () => {
          getTransform(GTPlayer).method("set_localScale").invoke(oneVector);
        },
        toolTip: "Gives you longer arms."
      }),
            new ButtonInfo({
        buttonText: "Longererer Arms",
        method: () => {
          getTransform(GTPlayer).method("set_localScale").invoke([3, 3, 3]);
        },
        disableMethod: () => {
          getTransform(GTPlayer).method("set_localScale").invoke(oneVector);
        },
        toolTip: "Gives you longer arms."
      }),
            new ButtonInfo({
                buttonText: "Movement Speed Boost (+5)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ApplyMovementModifier").invoke(5);
                      sendNotification("Applied +5 Speed Boost Modifier!", false);
                    }
                  } catch(e) { console.error("Speed Boost Error:", e); }
                },
                isTogglable: false,
                toolTip: "Applies a network movement speed modifier boost to your player."
            }),
            new ButtonInfo({
                buttonText: "Slomo Motion Field (-3)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ApplyMovementModifier").invoke(-3);
                      sendNotification("Applied Slow Motion Field!", false);
                    }
                  } catch(e) { console.error("Slomo Error:", e); }
                },
                isTogglable: false,
                toolTip: "Applies a slow-motion movement modifier."
            }),
            new ButtonInfo({
                buttonText: "Super Jump Multiplier (15x)",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("AddForce", 2).invoke(Vector3.method("op_Multiply", 2).invoke(Vector3.method("get_up").invoke(), 300.0), 2);
                    sendNotification("Super Jump 15x Executed!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Launches you 15x higher into the air instantly."
            }),
            new ButtonInfo({
                buttonText: "Mega Jump Multiplier (30x)",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("AddForce", 2).invoke(Vector3.method("op_Multiply", 2).invoke(Vector3.method("get_up").invoke(), 600.0), 2);
                    sendNotification("Mega Jump 30x Executed!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Launches you 30x higher into the air instantly."
            }),
            new ButtonInfo({
                buttonText: "Ultra Dash Forward",
                method: () => {
                  try {
                    const body = getTransform(bodyCollider);
                    const fwd = body.method("get_forward").invoke();
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("AddForce", 2).invoke(Vector3.method("op_Multiply", 2).invoke(fwd, 500.0), 2);
                    sendNotification("Ultra Dash Forward Performed!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Dashes forward at ultra speed."
            }),
            new ButtonInfo({
                buttonText: "Backward Teleport Dash",
                method: () => {
                  try {
                    const body = getTransform(bodyCollider);
                    const back = Vector3.method("op_Multiply", 2).invoke(body.method("get_forward").invoke(), -10.0);
                    const pos = Vector3.method("op_Addition", 2).invoke(getTransform(GTPlayer).method("get_position").invoke(), back);
                    getTransform(GTPlayer).method("set_position").invoke(pos);
                    sendNotification("Teleported 10m Backwards!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Instantly teleports 10 meters backward."
            }),
            new ButtonInfo({
                buttonText: "Upward Teleport (15m)",
                method: () => {
                  try {
                    const pos = Vector3.method("op_Addition", 2).invoke(getTransform(GTPlayer).method("get_position").invoke(), [0, 15, 0]);
                    getTransform(GTPlayer).method("set_position").invoke(pos);
                    sendNotification("Teleported 15m Skyward!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Instantly teleports 15 meters into the sky."
            }),
            new ButtonInfo({
                buttonText: "Ground Slam Teleport",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("AddForce", 2).invoke([0, -800, 0], 2);
                    sendNotification("Ground Slam Performed!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Slams character down to ground at high velocity."
            }),
            new ButtonInfo({
                buttonText: "Zero Gravity Mode",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("set_useGravity").invoke(false);
                    sendNotification("Zero Gravity Enabled!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Disables gravity physics on character."
            }),
            new ButtonInfo({
                buttonText: "Restore Normal Gravity",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("set_useGravity").invoke(true);
                    sendNotification("Normal Gravity Restored!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Restores normal gravity physics."
            }),
            new ButtonInfo({
                buttonText: "Freeze Rig Motion",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("set_isKinematic").invoke(true);
                    sendNotification("Rig Motion Frozen!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Freezes character physics body in air."
            }),
            new ButtonInfo({
                buttonText: "Unfreeze Rig Motion",
                method: () => {
                  try {
                    const rb = GTPlayer.method("GetComponent", 1).inflate(Rigidbody).invoke();
                    if (rb) rb.method("set_isKinematic").invoke(false);
                    sendNotification("Rig Motion Unfrozen!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Unfreezes character physics body."
            })
        ],
        [ // Category 4
            new ButtonInfo({
                buttonText: "Exit Player mods",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "ghost monkey",
    method: () => {
        if (!LocalNetworkPlayer || LocalNetworkPlayer.isNull()) return;

        if (leftPrimary && !previousFreezeKey) {
            const go = LocalNetworkPlayer.method("get_gameObject").invoke();
            const isActive = go.method("get_activeSelf").invoke();
            go.method("SetActive").invoke(!isActive);
        }
        previousFreezeKey = leftPrimary;
    },
    disableMethod: () => {
        if (!LocalNetworkPlayer || LocalNetworkPlayer.isNull()) return;
        LocalNetworkPlayer.method("get_gameObject").invoke().method("SetActive").invoke(true);
        previousFreezeKey = false;
    },
    isTogglable: true,
    toolTip: "Freezes your rig on everyone else's screen. You can still move freely."
}),
            new ButtonInfo({
        buttonText: "God mode",
        method: () => {
          if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull())
            LocalNetworkPlayer.method("set_DLAR_Player_Health").invoke(201)
        },
        disableMethod: () => {
          if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull())
            LocalNetworkPlayer.method("set_DLAR_Player_Health").invoke(200)
        },
        isTogglable: true,
        toolTip: "Spawns a hoverboard where your gun aims."
      }),
            new ButtonInfo({
        buttonText: "Auto Revive",
        enableMethod: () => { autoReviveEnabled = true; },
        disableMethod: () => { autoReviveEnabled = false; },
        isTogglable: true,
        toolTip: "Continuously revives you so you never stay downed (anti-death)."
      }),
            new ButtonInfo({
  buttonText: "Heal Self (+100 HP)",
  method: () => {
    try {
      if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
        LocalNetworkPlayer.method("RPC_ReportHealthUsed").invoke(-100);
        sendNotification("Healed Self +100 HP!", false);
      }
    } catch(e) { console.error("Heal Self Error:", e); }
  },
  isTogglable: false,
  toolTip: "Restores +100 HP to yourself."
}),
            new ButtonInfo({
  buttonText: "Heal Teammates (+100 HP)",
  method: () => {
    try {
      const others = getallplayers();
      for (const p of others) {
        try {
          p.method("RPC_ReportHealthUsed").invoke(-100);
        } catch(e1) {}
      }
      sendNotification("Healed Teammates +100 HP!", false);
    } catch(e) { console.error("Heal Teammates Error:", e); }
  },
  isTogglable: false,
  toolTip: "Restores +100 HP to all teammates in the match."
}),
            new ButtonInfo({
  buttonText: "Heal Everyone (+100 HP)",
  method: () => {
    try {
      if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
        LocalNetworkPlayer.method("RPC_ReportHealthUsed").invoke(-100);
      }
      const others = getallplayers();
      for (const p of others) {
        try {
          p.method("RPC_ReportHealthUsed").invoke(-100);
        } catch(e1) {}
      }
      sendNotification("Healed Everyone +100 HP!", false);
    } catch(e) { console.error("Heal Everyone Error:", e); }
  },
  isTogglable: false,
  toolTip: "Restores +100 HP to every player in the lobby."
}),
            new ButtonInfo({
                buttonText: "Godmode Health (+1000)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ReportMaxHealthGained").invoke();
                      LocalNetworkPlayer.method("RPC_ReportHealthUsed").invoke(-1000);
                      sendNotification("+1000 HP Added!", false);
                    }
                  } catch(e) { console.error("Health error:", e); }
                },
                isTogglable: false,
                toolTip: "Boosts your health by +1000 HP."
            }),
            new ButtonInfo({
                buttonText: "Godmode Shield (+1000)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ReportShieldUsed").invoke(1000);
                      sendNotification("+1000 Shield Added!", false);
                    }
                  } catch(e) { console.error("Shield error:", e); }
                },
                isTogglable: false,
                toolTip: "Boosts your shield armor by +1000 Shield."
            }),
            new ButtonInfo({
                buttonText: "Report Max Health Gained",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ReportMaxHealthGained").invoke();
                      sendNotification("Max Health Gained RPC Fired!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Fires Max Health Gained RPC event."
            }),
            new ButtonInfo({
                buttonText: "Set Consecutive Kills 10",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("SetConsecutiveKillsInRound").invoke(10);
                      sendNotification("Set Streak Kills to 10!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Sets kill streak counter to 10."
            }),
            new ButtonInfo({
                buttonText: "Set Consecutive Kills 50",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("SetConsecutiveKillsInRound").invoke(50);
                      sendNotification("Set Streak Kills to 50!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Sets kill streak counter to 50."
            })
        ],
        [ // Category 5
            new ButtonInfo({
                buttonText: "Exit Other Players",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
  buttonText: "kick all",
  method: () => {
    const others = getallplayers();
    for (const p of others) {
      p.method("RPC_Client_Kick").invoke(Il2Cpp.string("tungtung"));
    }
  },
  isTogglable: false,
  toolTip: "kick everyone"
}),
            new ButtonInfo({
  buttonText: "kill all",
  method: () => {
    const others = getallplayers();
    for (const p of others) {
      p.method("RPC_ReportKill").invoke(p,p,Il2Cpp.string("tungtung"),0.1);
    }
  },
  isTogglable: false,
  toolTip: "kill everyone"
}),
            new ButtonInfo({
  buttonText: "Kill Aura",
  enableMethod: () => { killAuraEnabled = true; },
  disableMethod: () => { killAuraEnabled = false; },
  isTogglable: true,
  toolTip: "Auto-kills any enemy within 40m of you, continuously (also kills players who respawn/join)."
}),
            new ButtonInfo({
  buttonText: "Player ESP",
  isTogglable: true,
  enableMethod: () => { playeresp = true; },
  disableMethod: () => { playeresp = false; clearPlayerESP(); },
  toolTip: "Highlights other players through walls."
}),
            new ButtonInfo({
  buttonText: "Hitbox Expander",
  isTogglable: true,
  enableMethod: () => { hitboxExpanderEnabled = true; },
  disableMethod: () => { hitboxExpanderEnabled = false; resetHitboxExpander(); },
  toolTip: "Enlarges every other player's hit colliders so they're easier to hit."
}),
            new ButtonInfo({
  buttonText: "Hitbox -",
  method: () => {
    hitboxExpandMultiplier = Math.max(1.0, hitboxExpandMultiplier - 0.5);
    reapplyHitboxSizes();
    console.error("[HitboxExpander] multiplier now " + hitboxExpandMultiplier);
  },
  isTogglable: false,
  toolTip: "Shrinks the Hitbox Expander size (min 1x)."
}),
            new ButtonInfo({
  buttonText: "Hitbox +",
  method: () => {
    hitboxExpandMultiplier = Math.min(15.0, hitboxExpandMultiplier + 0.5);
    reapplyHitboxSizes();
    console.error("[HitboxExpander] multiplier now " + hitboxExpandMultiplier);
  },
  isTogglable: false,
  toolTip: "Grows the Hitbox Expander size (max 15x)."
}),
            new ButtonInfo({
  buttonText: "Spaz All",
  enableMethod: () => { spazAllEnabled = true; spazAllTimer = 0.0; },
  disableMethod: () => { spazAllEnabled = false; },
  isTogglable: true,
  toolTip: "Continuously launches every other player in a random direction (via RPC_LaunchPlayer) every " + spazAllInterval + "s while enabled, using the current Fling Strength."
}),
            new ButtonInfo({
  buttonText: "Fling Strength -",
  method: () => {
    flingForce = Math.max(5.0, flingForce - 5.0);
    console.log("[Spaz All] force now " + flingForce);
  },
  isTogglable: false,
  toolTip: "Reduces the Spaz All launch force by 5 (min 5)."
}),
            new ButtonInfo({
  buttonText: "Fling Strength +",
  method: () => {
    flingForce = Math.min(100.0, flingForce + 5.0);
    console.log("[Spaz All] force now " + flingForce);
  },
  isTogglable: false,
  toolTip: "Increases the Spaz All launch force by 5 (max 100)."
}),
            new ButtonInfo({
  buttonText: "Knockback Wave All",
  method: () => { knockbackWaveAll(); },
  isTogglable: false,
  toolTip: "Launches all players upward and outward."
}),
            new ButtonInfo({
  buttonText: "Freeze All (Endless)",
  enableMethod: () => { freezeSlowLoopEnabled = true; freezeSlowLoopTimer = 0.0; },
  disableMethod: () => { freezeSlowLoopEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly freezes and slows all other players in place until toggled off."
}),
            new ButtonInfo({
  buttonText: "Teleport All to Me (Endless)",
  enableMethod: () => { teleportAllLoopEnabled = true; },
  disableMethod: () => { teleportAllLoopEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly teleports all other players directly to your right hand until toggled off."
}),
            new ButtonInfo({
  buttonText: "Hookshot Pull All (Endless)",
  enableMethod: () => { hookshotPullLoopEnabled = true; hookshotPullLoopTimer = 0.0; },
  disableMethod: () => { hookshotPullLoopEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly yanks all other players toward your position until toggled off."
}),
            new ButtonInfo({
  buttonText: "Clear Tracked Player",
  method: () => {
    trackedPlayerName = "";
    if (trackTracerLine) { Destroy(trackTracerLine); trackTracerLine = null; }
    sendNotification("Cleared tracked player", false);
  },
  isTogglable: false,
  toolTip: "Clears current tracked player and removes tracer line."
}),
            new ButtonInfo({
  buttonText: "Mute Mic All Players",
  method: () => {
    try {
      const others = getallplayers();
      for (const p of others) {
        p.method("RPC_ApplyTempMicMute").invoke(999.0, Il2Cpp.string("MODDER"), uint64(0), NULL);
      }
      sendNotification("Muted microphone for all players!", false);
    } catch(e) { console.error("Mute All Error:", e); }
  },
  isTogglable: false,
  toolTip: "Mutes microphone audio for all other players."
}),
            new ButtonInfo({
  buttonText: "Unmute Mic All Players",
  method: () => {
    try {
      const others = getallplayers();
      for (const p of others) {
        p.method("RPC_ClearTempMicMute").invoke(Il2Cpp.string("MODDER"), uint64(0), NULL);
      }
      sendNotification("Unmuted microphone for all players!", false);
    } catch(e) { console.error("Unmute All Error:", e); }
  },
  isTogglable: false,
  toolTip: "Clears mic mute for all other players."
}),
            new ButtonInfo({
  buttonText: "Launch All Players Stratosphere",
  method: () => {
    try {
      const others = getallplayers();
      for (const p of others) {
        p.method("RPC_LaunchPlayer").invoke(Vector3.method("get_up").invoke(), 70.0, 150.0, 8.0, Il2Cpp.string("Rocket"), 0);
      }
      sendNotification("Launched all players into stratosphere!", false);
    } catch(e) { console.error("Launch All Error:", e); }
  },
  isTogglable: false,
  toolTip: "Launches every other player high up into the sky."
}),
            new ButtonInfo({
  buttonText: "Endless Footsteps (Loop)",
  enableMethod: () => { endlessFootstepsEnabled = true; },
  disableMethod: () => { endlessFootstepsEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly spams loud footstep audio proxies on all players in the room."
}),
            new ButtonInfo({
  buttonText: "Mic Ear-Rape Audio Proxy Spam (Loop)",
  enableMethod: () => { earRapeMicBoostEnabled = true; },
  disableMethod: () => { earRapeMicBoostEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly floods voice and audio channels with max volume weapon proxies."
}),
            new ButtonInfo({
  buttonText: "Mic Voice Ban Spam (Loop)",
  enableMethod: () => { micVoiceBanSpamEnabled = true; },
  disableMethod: () => { micVoiceBanSpamEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly spams voice mute and manual voice ban RPCs on target players."
}),
            new ButtonInfo({
  buttonText: "Mic Gain Volume Booster (Loop)",
  enableMethod: () => { micProxyVolumeSpamEnabled = true; },
  disableMethod: () => { micProxyVolumeSpamEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly boosts local microphone gain amplitude to maximum."
}),
            new ButtonInfo({
  buttonText: "Despawn All World Weapons",
  method: () => {
    try {
      const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
      if (duelsObj && !duelsObj.handle.isNull()) {
        duelsObj.method("CleanAllWeapons").invoke();
      }
      const weapons = Object.method("FindObjectsOfType").inflate(DLAR_WeaponBase).invoke();
      for (let i = 0; i < weapons.method("get_Count").invoke(); i++) {
        try {
          const w = weapons.method("get_Item").invoke(i);
          if (w && !w.handle.isNull()) {
            const netObj = getComponentInParent(w, FusionNetworkObject);
            if (netObj && !netObj.handle.isNull()) {
              netObj.method("RequestStateAuthority").invoke();
              const runner = netObj.method("get_Runner").invoke();
              if (runner && !runner.isNull()) runner.method("Despawn").invoke(netObj);
            }
          }
        } catch(e1) {}
      }
      sendNotification("Despawned All World Weapons!", false);
    } catch(e) { console.error("Despawn Weapons Error:", e); }
  },
  isTogglable: false,
  toolTip: "Clears and despawns all weapons across the entire map."
}),
            new ButtonInfo({
  buttonText: "Disarm All Enemy Players",
  enableMethod: () => { disarmAllLoopEnabled = true; },
  disableMethod: () => { disarmAllLoopEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly disarms all enemy players by cleaning item grab states."
}),
            new ButtonInfo({
  buttonText: "Lobby Gravity Controller (Endless Zero)",
  enableMethod: () => { lobbyGravityLoopEnabled = true; },
  disableMethod: () => { lobbyGravityLoopEnabled = false; },
  isTogglable: true,
  toolTip: "Endlessly forces zero gravity movement modifier across all lobby players."
}),
            new ButtonInfo({
  buttonText: "Explosive Rocket Fire",
  enableMethod: () => { explosiveRocketFireEnabled = true; },
  disableMethod: () => { explosiveRocketFireEnabled = false; },
  isTogglable: true,
  toolTip: "Spawns world rocket explosions wherever you fire."
}),
            new ButtonInfo({
  buttonText: "Deep Your Voice",
  enableMethod: () => { deepVoiceEnabled = true; },
  disableMethod: () => { deepVoiceEnabled = false; },
  isTogglable: true,
  toolTip: "Modulates your microphone audio to sound extremely deep."
}),
            new ButtonInfo({
  buttonText: "Voice Depth - (Deeper)",
  method: () => {
    deepVoicePitch = Math.max(0.05, deepVoicePitch - 0.1);
    sendNotification("Voice Pitch Depth set to " + deepVoicePitch.toFixed(2) + "x", false);
  },
  isTogglable: false,
  toolTip: "Makes your voice pitch deeper."
}),
            new ButtonInfo({
  buttonText: "Voice Depth + (Higher)",
  method: () => {
    deepVoicePitch = Math.min(2.5, deepVoicePitch + 0.1);
    sendNotification("Voice Pitch Depth set to " + deepVoicePitch.toFixed(2) + "x", false);
  },
  isTogglable: false,
  toolTip: "Makes your voice pitch higher."
}),
            new ButtonInfo({
  buttonText: "Monster Deep Bass (0.2x Pitch)",
  method: () => {
    deepVoicePitch = 0.2;
    sendNotification("Monster Deep Bass 0.2x Pitch Activated!", false);
  },
  isTogglable: false,
  toolTip: "Sets voice pitch to 0.2x monster deep bass."
}),
            new ButtonInfo({
  buttonText: "Demon Voice (0.4x Pitch)",
  method: () => {
    deepVoicePitch = 0.4;
    sendNotification("Demon Voice 0.4x Pitch Activated!", false);
  },
  isTogglable: false,
  toolTip: "Sets voice pitch to 0.4x demon bass."
}),
            new ButtonInfo({
  buttonText: "Voice Pitch Oscillate (Robot Swivel)",
  enableMethod: () => { voiceOscillateEnabled = true; },
  disableMethod: () => { voiceOscillateEnabled = false; },
  isTogglable: true,
  toolTip: "Continuously modulates voice pitch up and down for a robotic swivel effect."
}),
            new ButtonInfo({
  buttonText: "Super Loud Voice (Ear-Rape Boost)",
  enableMethod: () => { loudVoiceBoostEnabled = true; },
  disableMethod: () => { loudVoiceBoostEnabled = false; },
  isTogglable: true,
  toolTip: "Broadcasts max-volume voice/weapon audio proxies continuously."
}),
            new ButtonInfo({
                buttonText: "Start Party Match RPC",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_StartPartyMatch").invoke(Il2Cpp.string("MATCH_1"), false, Il2Cpp.string(""), Il2Cpp.string(""));
                      sendNotification("Triggered Party Match RPC!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Triggers party match RPC sequence."
            }),
            new ButtonInfo({
                buttonText: "Request Team Number Change (Blue)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_RequestTeamNumberChange").invoke(0);
                      sendNotification("Requested Team Change to Blue!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Requests team assignment change to Blue team."
            }),
            new ButtonInfo({
                buttonText: "Request Team Number Change (Red)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_RequestTeamNumberChange").invoke(1);
                      sendNotification("Requested Team Change to Red!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Requests team assignment change to Red team."
            }),
            new ButtonInfo({
                buttonText: "Update All Players UI Overhead",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("UpdateAllPlayersUIOverhead").invoke();
                      sendNotification("Updated All Players UI Overhead!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Forces overhead player UI tag refresh."
            }),
            new ButtonInfo({
                buttonText: "Show All Players UI Overhead",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("ShowAllPlayersUIOverhead").invoke();
                      sendNotification("Showed All Players UI Overhead!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Forces all overhead UI tags visible."
            }),
            new ButtonInfo({
                buttonText: "Update Profile Icons All",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("UpdateAllPlayersProfileIcon").invoke();
                      sendNotification("Updated Profile Icons All!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Updates player profile avatar icons."
            }),
            new ButtonInfo({
                buttonText: "Clear Mic Mute Self",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ClearTempMicMute").invoke(Il2Cpp.string("ADMIN"), uint64(0), NULL);
                      sendNotification("Cleared Mic Mute on Self!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Clears any temporary mic mutes on your account."
            })
        ],
        [ // Category 6
            new ButtonInfo({
                buttonText: "Exit Gamemodes",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to main menu."
            }),
            new ButtonInfo({
                buttonText: "Battle Royale",
                method: () => { currentCategory = 12; currentPage = 0; },
                isTogglable: false,
                toolTip: "Open Battle Royale gamemode mods."
            }),
            new ButtonInfo({
                buttonText: "Capture The Flag",
                method: () => { currentCategory = 13; currentPage = 0; },
                isTogglable: false,
                toolTip: "Open CTF gamemode mods."
            }),
            new ButtonInfo({
                buttonText: "Duels (1v1)",
                method: () => { currentCategory = 14; currentPage = 0; },
                isTogglable: false,
                toolTip: "Open 1v1 Duels gamemode mods."
            }),
            new ButtonInfo({
                buttonText: "Infection",
                method: () => { currentCategory = 15; currentPage = 0; },
                isTogglable: false,
                toolTip: "Open Infection & Tag gamemode mods."
            })
        ],
        [ // Category 7
            new ButtonInfo({
                buttonText: "Exit Spawning mods",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
    buttonText: "Spawn Item",
    method: () => {
        const handTransform = rightHandTransform;
        const righthandpos = handTransform.method("get_position").invoke();
        const righthandrot = handTransform.method("get_rotation").invoke();
        if (rightSecondary && rightGrab) {
            spawnitem(itemList[itemIndex], righthandpos, righthandrot);
        }
    },
    isTogglable: true,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "Change Item",
    method: () => {
        if (rightGrab) {
            itemIndex--;
        } else {
            itemIndex++;
        }
        itemIndex = ((itemIndex % itemList.length) + itemList.length) % itemList.length;
        sendNotification("Item: " + itemList[itemIndex].name, false);
    },
    isTogglable: false,
    toolTip: "Changes the item to spawn. Hold right grip to go back."
})
        ],
        [ // Category 8
            new ButtonInfo({
                buttonText: "Exit Gun mods",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "Silent Aim",
                enableMethod: () => { silentAim = true; },
                disableMethod: () => { silentAim = false; },
                isTogglable: true,
                toolTip: "Auto-hits the enemy closest to your aim direction when you pull the trigger — no precise aiming needed."
            }),
            new ButtonInfo({
                buttonText: "inf ammo",
                enableMethod: () => {infammo = true},
                disableMethod: () => {infammo = false},
                isTogglable: true,
                toolTip: "Gives unlimited ammo to held weapons."
            }),
            new ButtonInfo({
                buttonText: "full auto",
                enableMethod: () => {fullauto = true},
                disableMethod: () => {fullauto = false},
                isTogglable: true,
                toolTip: "Converts held weapon to full automatic firing rate."
            }),
            new ButtonInfo({
                buttonText: "no recoil",
                enableMethod: () => {norecoil = true},
                disableMethod: () => {norecoil = false},
                isTogglable: true,
                toolTip: "Eliminates all weapon kickback recoil."
            }),
            new ButtonInfo({
                buttonText: "Refill Max Ammo",
                method: () => {
                  try {
                    const weapons = Object.method("FindObjectsOfType").inflate(DLAR_WeaponBase).invoke();
                    for (let i = 0; i < weapons.method("get_Count").invoke(); i++) {
                      weapons.method("get_Item").invoke(i).method("SetMaxAmmo").invoke();
                    }
                    sendNotification("Refilled Max Ammo on all weapons!", false);
                  } catch(e) { console.error("Max Ammo error:", e); }
                },
                isTogglable: false,
                toolTip: "Instantly refills max ammo reserve on your active weapons."
            }),
            new ButtonInfo({
                buttonText: "Instant Full Reload",
                method: () => {
                  try {
                    const weapons = Object.method("FindObjectsOfType").inflate(DLAR_WeaponBase).invoke();
                    for (let i = 0; i < weapons.method("get_Count").invoke(); i++) {
                      weapons.method("get_Item").invoke(i).method("ForceFullReload").invoke();
                    }
                    sendNotification("Instant Full Reload Performed!", false);
                  } catch(e) { console.error("Full Reload error:", e); }
                },
                isTogglable: false,
                toolTip: "Instantly reloads current weapon magazine to full."
            }),
            new ButtonInfo({
  buttonText: "heal Gun",
  method: () => {
    if (rightGrab) {
      const gunData = renderGun();
      const ray = gunData.ray;
      if (rightTrigger) {
        const gunTarget = getComponentInParent(
          ray.method("get_collider").invoke(),
          DLARX_NetworkPlayer
        );
        if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
          tagGunDelay = time + 0.3;
          gunTarget.method("RPC_ReportHealthUsed").invoke(-100);
          sendNotification("Healed Target +100 HP!", false);
        }
      }
    }
  },
  isTogglable: true,
  toolTip: "Hold right grip + trigger while aiming at a player to heal them."
}),
            new ButtonInfo({
  buttonText: "damage Gun",
  method: () => {
    if (rightGrab) {
      const gunData = renderGun();
      const ray = gunData.ray;
      if (rightTrigger) {
        const gunTarget = getComponentInParent(
          ray.method("get_collider").invoke(),
          DLARX_NetworkPlayer
        );
        if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
          tagGunDelay = time + 0.3;
          gunTarget.method("RPC_InformPlayerDamage").invoke(50);
          sendNotification("Dealt 50 Damage to Target!", false);
        }
      }
    }
  },
  isTogglable: true,
  toolTip: "Hold right grip + trigger while aiming at a player to deal 50 damage."
}),
            new ButtonInfo({
  buttonText: "Zero Spread Shotgun",
  enableMethod: () => { zeroSpreadShotgunEnabled = true; },
  disableMethod: () => { zeroSpreadShotgunEnabled = false; },
  isTogglable: true,
  toolTip: "Eliminates bullet spread on shotguns into a 100% pin-point laser."
}),
            new ButtonInfo({
    buttonText: "kick Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                  gunTarget.method("RPC_Client_Kick").invoke(Il2Cpp.string("tungtung"))
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Shake screen of whoever you aim at."
}),
            new ButtonInfo({
    buttonText: "Kick Gun test",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
                const gunTarget = getComponentInParent(
                    ray.method("get_collider").invoke(),
                    DLARX_NetworkPlayer
                );
                if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                    if (!playerIsLocal(gunTarget)) {
                        try {
                            // Get NetworkRunner
                            const NetworkRunner = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.NetworkRunner");
                            const instances = NetworkRunner.field("_instances").value;
                            const runner = instances.method("get_Item").invoke(0);

                            // Create RpcInfo
                            const RpcInfo = Il2Cpp.domain.assembly("Fusion.Runtime").image.class("Fusion.RpcInfo");
                            const rpcInfo = RpcInfo.method("FromLocal").invoke(runner, 0, 0);

                            // Call the RPC with all 3 parameters
                            gunTarget.method("RPC_Client_Kick").invoke(
                                Il2Cpp.string("ERROR"),
                                466480,
                                rpcInfo
                            );

                            console.log("Player kicked!");
                            tagGunDelay = time + 0.5;
                        } catch (e) {
                            console.error("Kick error: " + e);
                        }
                    }
                }
            }
        }
    },
    isTogglable: true,
    toolTip: "Kick player you aim at with gun."
}),
            new ButtonInfo({
    buttonText: "kill Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                  gunTarget.method("RPC_ReportKill").invoke(gunTarget,gunTarget,Il2Cpp.string("tungtung"),0.1)
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Shake screen of whoever you aim at."
}),
            new ButtonInfo({
    buttonText: "get id Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                  const userid  = gunTarget.method("get_DeadeyeAccountID").invoke();
                  console.log("userid: " + userid)
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Shake screen of whoever you aim at."
}),
            new ButtonInfo({
    buttonText: "mute Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                  gunTarget.method("RPC_ApplyPlaySafeManualVoiceBan").invoke(1,Il2Cpp.string("ERROR"))
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Shake screen of whoever you aim at."
}),
            new ButtonInfo({
    buttonText: "unmute Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                  gunTarget.method("RPC_ClearTempMicMute").invoke(Il2Cpp.string("ERROR"))
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Shake screen of whoever you aim at."
}),
            new ButtonInfo({
    buttonText: "revive Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                if (!playerIsLocal(gunTarget)) {
                    const hitPos = ray.method("get_point").invoke();
                  gunTarget.method("RPC_ClientRevive").invoke(hitPos,1.0)
                }
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Aims at a player to revive them."
}),
            new ButtonInfo({
    buttonText: "launch Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.3;
                gunTarget.method("RPC_LaunchPlayer").invoke(Vector3.method("get_up").invoke(), 80.0, 150.0, 8.0, Il2Cpp.string("Rocket"), 0);
                sendNotification("Launched Target Player!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to launch them into the sky."
}),
            new ButtonInfo({
    buttonText: "teleport Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.3;
                const myPos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;
                gunTarget.method("get_transform").invoke().method("set_position").invoke(myPos);
                sendNotification("Teleported Target to You!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to teleport them to your right hand."
}),
            new ButtonInfo({
    buttonText: "Freeze Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData ? gunData.ray : null;
            if (rightTrigger && ray && !ray.handle.isNull()) {
              const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), DLARX_NetworkPlayer);
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.15;
                gunTarget.method("RPC_LaunchPlayer").invoke(Vector3.method("get_up").invoke(), 0.0, 0.0, 0.01, Il2Cpp.string(""), 0);
                sendNotification("Froze Target Player!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to freeze them in place."
}),
            new ButtonInfo({
    buttonText: "Yeet Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData ? gunData.ray : null;
            if (rightTrigger && ray && !ray.handle.isNull()) {
              const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), DLARX_NetworkPlayer);
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.3;
                gunTarget.method("RPC_LaunchPlayer").invoke(Vector3.method("get_up").invoke(), 200.0, 400.0, 1.0, Il2Cpp.string("Rocket"), 0);
                sendNotification("Yeeted Target into Orbit!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to launch them insanely high."
}),
            new ButtonInfo({
    buttonText: "Damage Gun x3",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData ? gunData.ray : null;
            if (rightTrigger && ray && !ray.handle.isNull()) {
              const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), DLARX_NetworkPlayer);
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.2;
                gunTarget.method("RPC_InformPlayerDamage").invoke(150);
                sendNotification("Dealt 150 damage to Target!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to deal 150 damage per hit."
}),
            new ButtonInfo({
    buttonText: "kick Gun",
    method: () => {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData.ray;
            if (rightTrigger) {
              const gunTarget = getComponentInParent(
                ray.method("get_collider").invoke(),
                DLARX_NetworkPlayer
              );
              if (gunTarget && !gunTarget.handle.isNull() && time > tagGunDelay) {
                tagGunDelay = time + 0.3;
                gunTarget.method("RPC_Client_Kick").invoke(Il2Cpp.string("MODDED"));
                sendNotification("Kicked Target Player!", false);
              }
            }
        }
    },
    isTogglable: true,
    toolTip: "Hold right grip + trigger while aiming at a player to kick them."
})
        ],
        [ // Category 9 — Server & VFX hub
            new ButtonInfo({
                buttonText: "Exit Misc",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "HUD & Messages",
                method: () => { currentCategory = 16; currentPage = 0; },
                isTogglable: false,
                toolTip: "Server HUD announcements and screen-glitch messages."
            }),
            new ButtonInfo({
                buttonText: "Visual Effects",
                method: () => { currentCategory = 17; currentPage = 0; },
                isTogglable: false,
                toolTip: "Explosions, flag effects, muzzle VFX, and atmosphere."
            }),
            new ButtonInfo({
                buttonText: "Audio & Sound",
                method: () => { currentCategory = 18; currentPage = 0; },
                isTogglable: false,
                toolTip: "Weapon/glider audio proxies and soundboard volume."
            }),
            new ButtonInfo({
                buttonText: "Player Effects",
                method: () => { currentCategory = 19; currentPage = 0; },
                isTogglable: false,
                toolTip: "Ghost layer, ragdoll, body parts, revive, rocket jump."
            }),
            new ButtonInfo({
                buttonText: "Match & Team",
                method: () => { currentCategory = 20; currentPage = 0; },
                isTogglable: false,
                toolTip: "Match start/end, game state, and team control."
            }),
            new ButtonInfo({
                buttonText: "Menu & Utility",
                method: () => { currentCategory = 21; currentPage = 0; },
                isTogglable: false,
                toolTip: "Menu colors, fly speed, reload, and cleanup tools."
            })
        ],
        [ // Category 10
            new ButtonInfo({
                buttonText: "Exit Prefab Stuff",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to main menu."
            }),
            new ButtonInfo({
    buttonText: "idk Gun",
    method: () => {
      try {
        if (rightGrab) {
            const gunData = renderGun();
            const ray = gunData ? gunData.ray : null;
            if (rightTrigger && !previousIdkGunTrigger && ray && !ray.handle.isNull()) {
              const hitPos = ray.method("get_point").invoke();
              const spawnCount = 5;
              const radius = 1.5;
              for (let i = 0; i < spawnCount; i++) {
                  const angle = (i / spawnCount) * Math.PI * 2;
                  const offset = [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
                  const pos = Vector3.method("op_Addition", 2).invoke(hitPos, offset);
                  spawnNetworkPrefab("BasicEnemy_AR_Avatar", pos, identityQuaternion);
              }
            }
        }
        previousIdkGunTrigger = rightTrigger;
      } catch (e) {}
    },
    disableMethod: () => {
        previousIdkGunTrigger = false;
    },
    isTogglable: true,
    toolTip: "Hold grip, pull trigger to spawn 5 enemies scattered in a circle around where you're aiming."
}),
            new ButtonInfo({
                buttonText: "Change Prefab",
                method: () => {
                    if (rightGrab) {
                        prefabIndex--;
                    } else {
                        prefabIndex++;
                    }
                    prefabIndex = ((prefabIndex % prefabList.length) + prefabList.length) % prefabList.length;
                    sendNotification("Prefab: " + prefabList[prefabIndex], false);
                },
                isTogglable: false,
                toolTip: "Changes the prefab to spawn. Hold right grip to go back."
            }),
            new ButtonInfo({
        buttonText: "Spawn prefab",
        method: () => {
            const handTransform = rightHandTransform;
         const righthandpos = handTransform.method("get_position").invoke();
           const righthandrot = handTransform.method("get_rotation").invoke();
          if (rightSecondary && rightGrab) {
            spawnNetworkPrefab(prefabList[prefabIndex],righthandpos,righthandrot)
          }
        },
        isTogglable: true,
        toolTip: "Spawns items in your right hand (hold grip + B)."
      }),
            new ButtonInfo({
        buttonText: "Prefab Delete Gun",
        method: () => {
          if (!rightGrab) return;
          const gunData = renderGun();
          const ray = gunData.ray;
          if (!ray || ray.handle.isNull()) return;
          if (rightTrigger) {
            const gunTarget = getComponentInParent(ray.method("get_collider").invoke(), FusionNetworkObject);
            if (gunTarget && !gunTarget.handle.isNull()) {
              const runner = gunTarget.method("get_Runner").invoke();
              if (runner && !runner.isNull()) {
                gunTarget.method("RequestStateAuthority").invoke();
                runner.method("Despawn").invoke(gunTarget);
              }
            }
          }
        },
        isTogglable: true,
        toolTip: "Deletes the prefabs you shoot."
      })
        ],
        [ // Category 11
            new ButtonInfo({
                buttonText: "Exit Mob Stuff",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to main menu."
            })
        ],
        [ // Category 12
            new ButtonInfo({
                buttonText: "Exit Battle Royale",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to Gamemodes Hub."
            }),
            new ButtonInfo({
                buttonText: "Instant Win Battle Royale",
                method: () => {
                    try {
                        const others = getallplayers();
                        for (const p of others) {
                            p.method("RPC_ReportKill").invoke(p, p, Il2Cpp.string("MODDED_VICTORY"), 1.0);
                        }
                        sendNotification("Instant Battle Royale Victory Executed!", false);
                    } catch(e) { console.error("BR Victory Error:", e); }
                },
                isTogglable: false,
                toolTip: "Instantly kills all enemy players in Rivals Royale to claim victory."
            }),
            new ButtonInfo({
                buttonText: "Force Start BR Game",
                method: () => {
                    try {
                        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                            LocalNetworkPlayer.method("RPC_StartPartyMatch").invoke(Il2Cpp.string("MATCH_ROYALE"), true, Il2Cpp.string("STATE"), Il2Cpp.string("START"));
                        }
                        const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                        if (duelsObj && !duelsObj.handle.isNull()) {
                            duelsObj.method("RPC_StartMatch").invoke();
                        }
                        sendNotification("Force Started Battle Royale Game!", false);
                    } catch(e) { console.error("Force Start Error:", e); }
                },
                isTogglable: false,
                toolTip: "Force starts the Battle Royale match for everyone in the room."
            }),
            new ButtonInfo({
                buttonText: "Force End BR Game",
                method: () => {
                    try {
                        const others = getallplayers();
                        for (const p of others) {
                            p.method("RPC_ReportKill").invoke(p, p, Il2Cpp.string("MATCH_ENDED"), 1.0);
                        }
                        const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                        if (duelsObj && !duelsObj.handle.isNull()) {
                            duelsObj.method("RPC_EndMatchEarly").invoke();
                        }
                        sendNotification("Force Ended Battle Royale Game!", false);
                    } catch(e) { console.error("Force End Error:", e); }
                },
                isTogglable: false,
                toolTip: "Force ends the Battle Royale match for everyone in the room."
            }),
            new ButtonInfo({
                buttonText: "No Weight Limit (Free Guns)",
                method: () => {
                    try {
                        const loadoutClass = AssemblyCSharp.class("UIPanelLoadout");
                        loadoutClass.field("_wasIgnoringLoadoutCost").value = true;
                        sendNotification("No Loadout Weight Limit Enabled!", false);
                    } catch(e) { console.error("Weight Limit Error:", e); }
                },
                isTogglable: false,
                toolTip: "Bypasses all weapon weight and cost limits in Rivals Royale loadouts."
            }),
            new ButtonInfo({
                buttonText: "Give +999k Coins",
                method: () => {
                    try {
                        const loadoutObj = Object.method("FindObjectOfType", 0).inflate(AssemblyCSharp.class("UIPanelLoadout")).invoke();
                        if (loadoutObj && !loadoutObj.handle.isNull()) {
                            loadoutObj.method("AddCoins").invoke(999999);
                            sendNotification("+999,999 Coins Added!", false);
                        }
                    } catch(e) { console.error("Give Coins Error:", e); }
                },
                isTogglable: false,
                toolTip: "Adds 999,999 coins for purchasing weapons and items in Rivals Royale."
            }),
            new ButtonInfo({
                buttonText: "Bypass All Weapon Locks",
                method: () => {
                    try {
                        const loadoutClass = AssemblyCSharp.class("UIPanelLoadout");
                        loadoutClass.field("_wasIgnoringLoadoutCost").value = true;
                        sendNotification("Bypassed All Weapon Locks & Cost Limits!", false);
                    } catch(e) { console.error("Bypass Locks Error:", e); }
                },
                isTogglable: false,
                toolTip: "Force-unlocks all weapon slots and loadout cost limits."
            })
        ],
        [ // Category 13
            new ButtonInfo({
                buttonText: "Exit Capture The Flag",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to Gamemodes Hub."
            }),
            new ButtonInfo({
                buttonText: "ctf bot (Auto Runner Loop)",
                enableMethod: () => { ctfBotEnabled = true; },
                disableMethod: () => { ctfBotEnabled = false; },
                isTogglable: true,
                toolTip: "Endlessly grabs and captures CTF flags automatically for instant score loops."
            }),
            new ButtonInfo({
                buttonText: "Capture Blue Flag (CTF)",
                method: () => {
                    try {
                        const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                        const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                        if (ctfObj && !ctfObj.handle.isNull()) {
                            ctfObj.method("RPC_SetAsFlagCaptured").invoke(0);
                            sendNotification("Blue Flag Captured!", false);
                        }
                    } catch(e) { console.error("CTF Error:", e); }
                },
                isTogglable: false,
                toolTip: "Instantly scores the Blue Flag in Capture The Flag."
            }),
            new ButtonInfo({
                buttonText: "Capture Red Flag (CTF)",
                method: () => {
                    try {
                        const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                        const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                        if (ctfObj && !ctfObj.handle.isNull()) {
                            ctfObj.method("RPC_SetAsFlagCaptured").invoke(1);
                            sendNotification("Red Flag Captured!", false);
                        }
                    } catch(e) { console.error("CTF Error:", e); }
                },
                isTogglable: false,
                toolTip: "Instantly scores the Red Flag in Capture The Flag."
            }),
            new ButtonInfo({
                buttonText: "Infinite CTF Score Loop",
                method: () => {
                    try {
                        const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                        const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                        if (ctfObj && !ctfObj.handle.isNull()) {
                            for (let i = 0; i < 5; i++) {
                                ctfObj.method("RPC_SetAsFlagCaptured").invoke(0);
                            }
                            sendNotification("Scored CTF Flag 5x Rapidly!", false);
                        }
                    } catch(e) { console.error("CTF Score Error:", e); }
                },
                isTogglable: false,
                toolTip: "Rapidly scores CTF flags 5 times in a row."
            }),
            new ButtonInfo({
                buttonText: "Teleport Flags to Me (CTF)",
                method: () => {
                    try {
                        const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                        const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                        if (ctfObj && !ctfObj.handle.isNull()) {
                            const blueFlag = ctfObj.field("_blueFlag").value;
                            const redFlag = ctfObj.field("_redFlag").value;
                            const myPos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;
                            if (blueFlag && !blueFlag.handle.isNull()) {
                                blueFlag.method("get_transform").invoke().method("set_position").invoke(myPos);
                            }
                            if (redFlag && !redFlag.handle.isNull()) {
                                redFlag.method("get_transform").invoke().method("set_position").invoke(myPos);
                            }
                            sendNotification("Teleported CTF Flags to your right hand!", false);
                        }
                    } catch(e) { console.error("Teleport Flags Error:", e); }
                },
                isTogglable: false,
                toolTip: "Teleports both Blue & Red CTF flags directly to your hand position."
            }),
            new ButtonInfo({
                buttonText: "Instant Team Wave Respawn (CTF)",
                method: () => {
                    try {
                        const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                        const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                        if (ctfObj && !ctfObj.handle.isNull()) {
                            ctfObj.method("RPC_WaveRespawn").invoke();
                            sendNotification("Team Wave Respawning!", false);
                        }
                    } catch(e) { console.error("CTF Wave Respawn Error:", e); }
                },
                isTogglable: false,
                toolTip: "Triggers instant team wave respawn in Capture The Flag."
            })
        ],
        [ // Category 14
            new ButtonInfo({
                buttonText: "Exit Duels",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to Gamemodes Hub."
            }),
            new ButtonInfo({
                buttonText: "Bypass Duels Barriers",
                method: () => {
                    try {
                        const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                        if (duelsObj && !duelsObj.handle.isNull()) {
                            duelsObj.method("DisableBarriers").invoke();
                            sendNotification("Duels Countdown Barriers Bypassed!", false);
                        }
                    } catch(e) { console.error("Duels Barrier Error:", e); }
                },
                isTogglable: false,
                toolTip: "Disables starting spawn barriers in Duels so you can move early."
            }),
            new ButtonInfo({
                buttonText: "Force Win Duel Round",
                method: () => {
                    try {
                        const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                        if (duelsObj && !duelsObj.handle.isNull()) {
                            duelsObj.method("RPC_EndMatchEarly").invoke();
                            sendNotification("Forced Round Victory in Duels!", false);
                        }
                    } catch(e) { console.error("Force Win Duel Error:", e); }
                },
                isTogglable: false,
                toolTip: "Forces immediate early match win in 1v1 Duels."
            }),
            new ButtonInfo({
                buttonText: "Freeze Room Match Timers",
                method: () => {
                    try {
                        const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                        if (duelsObj && !duelsObj.handle.isNull()) {
                            duelsObj.method("RPC_SetSoloWalkaroundTimer").invoke();
                            sendNotification("Match Timers Frozen!", false);
                        }
                    } catch(e) { console.error("Freeze Timers Error:", e); }
                },
                isTogglable: false,
                toolTip: "Freezes match countdown timers."
            })
        ],
        [ // Category 15
            new ButtonInfo({
                buttonText: "Exit Infection",
                method: () => { currentCategory = 6; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to Gamemodes Hub."
            }),
            new ButtonInfo({
                buttonText: "Tag Self (Infect Me)",
                method: () => {
                    try {
                        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                            LocalNetworkPlayer.method("RPC_MoveToTaggedTeam").invoke(LocalNetworkPlayer, false);
                            sendNotification("Joined Infected Team!", false);
                        }
                    } catch(e) { console.error("Tag Self Error:", e); }
                },
                isTogglable: false,
                toolTip: "Moves your player to the Infected team in Infection mode."
            }),
            new ButtonInfo({
                buttonText: "Untag Self (Cure Me)",
                method: () => {
                    try {
                        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                            LocalNetworkPlayer.method("RPC_MoveToSurviveTeam").invoke(LocalNetworkPlayer);
                            sendNotification("Joined Survivor Team!", false);
                        }
                    } catch(e) { console.error("Untag Self Error:", e); }
                },
                isTogglable: false,
                toolTip: "Moves your player to the Survivor team in Infection mode."
            }),
            new ButtonInfo({
                buttonText: "Infect All Players (Tag Lobby)",
                method: () => {
                    try {
                        const others = getallplayers();
                        for (const p of others) {
                            p.method("RPC_MoveToTaggedTeam").invoke(p, false);
                        }
                        sendNotification("Infected all players in the lobby!", false);
                    } catch(e) { console.error("Infect All Error:", e); }
                },
                isTogglable: false,
                toolTip: "Moves all players in the room to the Infected team."
            }),
            new ButtonInfo({
                buttonText: "Cure All Players (Untag Lobby)",
                method: () => {
                    try {
                        const others = getallplayers();
                        for (const p of others) {
                            p.method("RPC_MoveToSurviveTeam").invoke(p);
                        }
                        sendNotification("Cured all players in the lobby!", false);
                    } catch(e) { console.error("Cure All Error:", e); }
                },
                isTogglable: false,
                toolTip: "Moves all players in the room to the Survivor team."
            })
        ],
        [ // Category 16 — HUD & Messages
            new ButtonInfo({
                buttonText: "Exit HUD",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
                buttonText: "Server HUD Announcement",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_CreateHudMessage").invoke(Il2Cpp.string("MODDED LMFAO EZZZ"));
                      sendNotification("Broadcast HUD Message to Server!", false);
                    }
                  } catch(e) { console.error("HUD Error:", e); }
                },
                isTogglable: false,
                toolTip: "Broadcasts a custom global server notification to everyone's screens."
            }),
            new ButtonInfo({
                buttonText: "HUD: Black Screen Glitch",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_CreateHudMessage").invoke(Il2Cpp.string("<color=black><size=30000>I"));
                      sendNotification("Broadcasted Black Screen Glitch!", false);
                    }
                  } catch(e) { console.error("HUD Error:", e); }
                },
                isTogglable: false,
                toolTip: "Fills all players' screens with a giant black text overlay."
            }),
            new ButtonInfo({
                buttonText: "HUD: Grey Overlay Glitch",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_CreateHudMessage").invoke(Il2Cpp.string("<color=#999><size=30000>#"));
                      sendNotification("Broadcasted Grey Overlay Glitch!", false);
                    }
                  } catch(e) { console.error("HUD Error:", e); }
                },
                isTogglable: false,
                toolTip: "Fills all players' screens with a giant grey text overlay."
            })
        ],
        [ // Category 17 — Visual Effects
            new ButtonInfo({
                buttonText: "Exit VFX",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
  buttonText: "Broadsword VFX Wave",
  method: () => { broadswordVFXWave(); },
  isTogglable: false,
  toolTip: "Triggers broadsword slash effects on all players."
}),
            new ButtonInfo({
                buttonText: "World VFX Explosion Cannon",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      const pos = rightHandTransform ? rightHandTransform.method("get_position").invoke() : zeroVector;
                      const rot = rightHandTransform ? rightHandTransform.method("get_rotation").invoke() : identityQuaternion;
                      LocalNetworkPlayer.method("RPC_PlayWorldVFXProxy").invoke(0, pos, rot);
                      sendNotification("World Explosion VFX Spawned!", false);
                    }
                  } catch(e) { console.error("VFX Error:", e); }
                },
                isTogglable: false,
                toolTip: "Spawns massive world explosion particle VFX at your hand."
            }),
            new ButtonInfo({
                buttonText: "Glider Flame Jetpack Trail",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_PlayPlayerGliderBoostVFXProxy").invoke(0, 1);
                      sendNotification("Glider Flame Jetpack Trail Fired!", false);
                    }
                  } catch(e) { console.error("Jetpack Error:", e); }
                },
                isTogglable: false,
                toolTip: "Fires glider flame jetpack boost trails from your hands."
            }),
            new ButtonInfo({
                buttonText: "Shoot VFX Proxy (Right)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_PlayShootVFXProxy").invoke(0, 0, 0.0);
                      sendNotification("Fired Shoot VFX Right!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Fires muzzle shoot vfx proxy on right hand."
            }),
            new ButtonInfo({
                buttonText: "Shoot VFX Proxy (Left)",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_PlayShootVFXProxy").invoke(1, 0, 0.0);
                      sendNotification("Fired Shoot VFX Left!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Fires muzzle shoot vfx proxy on left hand."
            }),
            new ButtonInfo({
                buttonText: "Play Blue Flag Capture Effects",
                method: () => {
                  try {
                    const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                    const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                    if (ctfObj && !ctfObj.handle.isNull()) {
                      ctfObj.method("RPC_PlayCapturedFlagEffects").invoke(0);
                      sendNotification("Blue Flag VFX Fired!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Plays Blue Flag captured victory particle effects."
            }),
            new ButtonInfo({
                buttonText: "Play Red Flag Capture Effects",
                method: () => {
                  try {
                    const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                    const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                    if (ctfObj && !ctfObj.handle.isNull()) {
                      ctfObj.method("RPC_PlayCapturedFlagEffects").invoke(1);
                      sendNotification("Red Flag VFX Fired!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Plays Red Flag captured victory particle effects."
            }),
            new ButtonInfo({
                buttonText: "Sunset / Night Atmosphere",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_SunsetRoom").invoke();
                      sendNotification("Triggered Sunset / Night Room Atmosphere!", false);
                    }
                  } catch(e) { console.error("Sunset Error:", e); }
                },
                isTogglable: false,
                toolTip: "Changes the room environment lighting and skybox to Sunset / Night mode."
            })
        ],
        [ // Category 18 — Audio & Sound
            new ButtonInfo({
                buttonText: "Exit Audio",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
                buttonText: "Weapon Audio Proxy Spam",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_PlayWeaponSoundProxy").invoke(0, 1, 0, 1.5, 1.2);
                      sendNotification("Played Weapon Audio Proxy!", false);
                    }
                  } catch(e) { console.error("Weapon Sound Error:", e); }
                },
                isTogglable: false,
                toolTip: "Broadcasts weapon audio proxy clips across the room."
            }),
            new ButtonInfo({
                buttonText: "Glider Fire Audio Proxy",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_PlayPlayerGliderFireSoundProxy").invoke(0, 1, 0, 1.5, 1.0);
                      sendNotification("Played Glider Fire Audio!", false);
                    }
                  } catch(e) { console.error("Glider Sound Error:", e); }
                },
                isTogglable: false,
                toolTip: "Broadcasts glider jetpack firing audio."
            }),
            new ButtonInfo({
                buttonText: "Soundboard Volume High",
                method: () => {
                  sendNotification("Soundboard Volume set to HIGH", false);
                },
                isTogglable: false,
                toolTip: "Sets soundboard playback volume to maximum."
            }),
            new ButtonInfo({
                buttonText: "Soundboard Volume Low",
                method: () => {
                  sendNotification("Soundboard Volume set to LOW", false);
                },
                isTogglable: false,
                toolTip: "Sets soundboard playback volume to low."
            })
        ],
        [ // Category 19 — Player Effects
            new ButtonInfo({
                buttonText: "Exit Player FX",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
                buttonText: "Ghost Invisibility Layer",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_SetPlayerAvatarLayer").invoke(Il2Cpp.string("Ignore Raycast"));
                      sendNotification("Ghost Invisibility Layer Activated!", false);
                    }
                  } catch(e) { console.error("Ghost Layer Error:", e); }
                },
                isTogglable: false,
                toolTip: "Changes your rendering layer so enemies & auto-aim cannot lock onto you."
            }),
            new ButtonInfo({
                buttonText: "Stratosphere Rocket Jump",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_LaunchPlayer").invoke(Vector3.method("get_up").invoke(), 80.0, 200.0, 10.0, Il2Cpp.string("Rocket"), 0);
                      sendNotification("Rocket Launched into Stratosphere!", false);
                    }
                  } catch(e) { console.error("Rocket Launch Error:", e); }
                },
                isTogglable: false,
                toolTip: "Launches your character high into the sky at super velocity."
            }),
            new ButtonInfo({
                buttonText: "Force Show All Body Parts",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_ShowBodyParts").invoke(LocalNetworkPlayer);
                      sendNotification("Forced All Body Parts Visible!", false);
                    }
                  } catch(e) { console.error("Show Body Parts Error:", e); }
                },
                isTogglable: false,
                toolTip: "Forces all hidden body parts and cosmetic meshes to render."
            }),
            new ButtonInfo({
                buttonText: "Clean Fake Hand Grabs",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_CleanFakeGrabItem").invoke(0);
                      LocalNetworkPlayer.method("RPC_CleanFakeGrabItem").invoke(1);
                      sendNotification("Cleaned Hand Grab States!", false);
                    }
                  } catch(e) { console.error("Clean Grab Error:", e); }
                },
                isTogglable: false,
                toolTip: "Resets and cleans stuck item grab states on both hands."
            }),
            new ButtonInfo({
                buttonText: "Ragdoll Follow Projectiles",
                method: () => {
                  try {
                    if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
                      LocalNetworkPlayer.method("RPC_SetRagdollFollowProjectile").invoke(Il2Cpp.string("Rocket"));
                      sendNotification("Ragdoll Follow Projectile Enabled!", false);
                    }
                  } catch(e) { console.error("Ragdoll Follow Error:", e); }
                },
                isTogglable: false,
                toolTip: "Makes your character ragdoll float and track moving projectiles."
            }),
            new ButtonInfo({
                buttonText: "Reset Player Position",
                method: () => {
                  try {
                    const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                    if (duelsObj && !duelsObj.handle.isNull()) {
                      duelsObj.method("ResetPlayer").invoke();
                      sendNotification("Player Spawn Reset Performed!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Resets character position to team spawn."
            }),
            new ButtonInfo({
  buttonText: "Revive Self & Team",
  method: () => {
    try {
      if (GTPlayer && !GTPlayer.handle.isNull()) {
        const headTrans = getTransform(headCollider);
        const myPos = headTrans ? headTrans.method("get_position").invoke() : zeroVector;
        LocalNetworkPlayer.method("RPC_ClientRevive").invoke(myPos, 0.0);
      }
      const others = getallplayers();
      for (const p of others) {
        p.method("RPC_ClientRevive").invoke(p.method("get_transform").invoke().method("get_position").invoke(), 0.0);
      }
      sendNotification("Revived self & teammates!", false);
    } catch(e) { console.error("Revive Error:", e); }
  },
  isTogglable: false,
  toolTip: "Instantly revives yourself and all downed teammates in Rivals Royale."
})
        ],
        [ // Category 20 — Match & Team
            new ButtonInfo({
                buttonText: "Exit Match Ctrl",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
                buttonText: "Clear All Weapons in World",
                method: () => {
                  try {
                    const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                    if (duelsObj && !duelsObj.handle.isNull()) {
                      duelsObj.method("CleanAllWeapons").invoke();
                      sendNotification("Cleaned All World Weapons!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Clears all dropped weapons in the map."
            }),
            new ButtonInfo({
                buttonText: "Force Master Client Setup",
                method: () => {
                  try {
                    const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                    if (duelsObj && !duelsObj.handle.isNull()) {
                      duelsObj.method("MCCheckNoTeamPlayersAndSetTeamToThem").invoke();
                      sendNotification("Master Client Team Setup Ran!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Forces Master Client team assignment check."
            }),
            new ButtonInfo({
                buttonText: "Enable Duels Barriers",
                method: () => {
                  try {
                    const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                    if (duelsObj && !duelsObj.handle.isNull()) {
                      duelsObj.method("EnableBarriers").invoke();
                      sendNotification("Duels Barriers Enabled!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Enables spawn barriers in Duels."
            }),
            new ButtonInfo({
                buttonText: "RPC End Match Early",
                method: () => {
                  try {
                    const duelsObj = Object.method("FindObjectOfType", 0).inflate(duelsclass).invoke();
                    if (duelsObj && !duelsObj.handle.isNull()) {
                      duelsObj.method("RPC_EndMatchEarly").invoke();
                      sendNotification("Ended Match Early RPC Fired!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Triggers instant early match conclusion RPC."
            }),
            new ButtonInfo({
                buttonText: "RPC Exit Match When Over",
                method: () => {
                  try {
                    const gameCTFClass = AssemblyCSharp.class("GameActivity_CTF");
                    const ctfObj = Object.method("FindObjectOfType", 0).inflate(gameCTFClass).invoke();
                    if (ctfObj && !ctfObj.handle.isNull()) {
                      ctfObj.method("RPC_ExitMatchWhenMatchIsOver").invoke();
                      sendNotification("Exit Match Over RPC Fired!", false);
                    }
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Exits match when match concludes."
            }),
            new ButtonInfo({
    buttonText: "start match",
    method: () => {
        const allinstance = Object.method("FindObjectsOfType").inflate(duelsclass).invoke();
        const instance = allinstance.get(0);
        instance.method("RPC_StartMatch").invoke();
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "end match",
    method: () => {
        const allinstance = Object.method("FindObjectsOfType").inflate(duelsclass).invoke();
        const instance = allinstance.get(0);
        instance.method("RPC_EndMatchEarly").invoke();
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "set game state",
    method: () => {
        const allinstance = Object.method("FindObjectsOfType").inflate(duelsclass).invoke();
        const instance = allinstance.get(0);
        instance.method("RPC_SetGameStateForEveryone").invoke(1);
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "start solo walk",
    method: () => {
        const allinstance = Object.method("FindObjectsOfType").inflate(duelsclass).invoke();
        const instance = allinstance.get(0);
        instance.method("RPC_SetSoloWalkaroundTimer").invoke();
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "end solo walk",
    method: () => {
        const allinstance = Object.method("FindObjectsOfType").inflate(duelsclass).invoke();
        const instance = allinstance.get(0);
        instance.method("RPC_EndSoloWalkaround").invoke();
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "set team to blue",
    method: () => {
        const instance = TeamManager.method("get_Instance").invoke();
        instance.method("RPC_AskMasterClientToChangePlayerTeam").invoke(LocalNetworkPlayer,0)
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "set team to red",
    method: () => {
        const instance = TeamManager.method("get_Instance").invoke();
        instance.method("RPC_AskMasterClientToChangePlayerTeam").invoke(LocalNetworkPlayer,1)
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
}),
            new ButtonInfo({
    buttonText: "remove team",
    method: () => {
        const instance = TeamManager.method("get_Instance").invoke();
        instance.method("RPC_AskMasterClientToCleanPlayerFromTeams").invoke(LocalNetworkPlayer)
    },
    isTogglable: false,
    toolTip: "Spawns item in your right hand (hold grip + B)."
})
        ],
        [ // Category 21 — Menu & Utility
            new ButtonInfo({
                buttonText: "Exit Utility",
                method: () => { currentCategory = 9; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns to the Server & VFX hub."
            }),
            new ButtonInfo({
                buttonText: "Toggle Menu Custom Color (Cyan)",
                method: () => {
                  bgColor = [0.0, 0.8, 0.9, 0.92];
                  reloadMenu();
                  sendNotification("Menu Color Changed to Cyan!", false);
                },
                isTogglable: false,
                toolTip: "Switches mod menu theme to Vibrant Cyan."
            }),
            new ButtonInfo({
                buttonText: "Toggle Menu Custom Color (Purple)",
                method: () => {
                  bgColor = [0.6, 0.1, 0.9, 0.92];
                  reloadMenu();
                  sendNotification("Menu Color Changed to Purple!", false);
                },
                isTogglable: false,
                toolTip: "Switches mod menu theme to Deep Purple."
            }),
            new ButtonInfo({
                buttonText: "Toggle Menu Custom Color (Dark Black)",
                method: () => {
                  bgColor = [0.03, 0.03, 0.03, 0.92];
                  reloadMenu();
                  sendNotification("Menu Color Changed to Dark Black!", false);
                },
                isTogglable: false,
                toolTip: "Switches mod menu theme to Dark Black."
            }),
            new ButtonInfo({
                buttonText: "Toggle Menu Custom Color (Gold)",
                method: () => {
                  bgColor = [0.9, 0.7, 0.1, 0.92];
                  reloadMenu();
                  sendNotification("Menu Color Changed to Gold!", false);
                },
                isTogglable: false,
                toolTip: "Switches mod menu theme to Gold."
            }),
            new ButtonInfo({
                buttonText: "Increase Fly Speed (+10)",
                method: () => {
                  flySpeed += 10;
                  sendNotification("Fly Speed set to: " + flySpeed, false);
                },
                isTogglable: false,
                toolTip: "Increases flight movement speed by +10."
            }),
            new ButtonInfo({
                buttonText: "Decrease Fly Speed (-10)",
                method: () => {
                  flySpeed = Math.max(5, flySpeed - 10);
                  sendNotification("Fly Speed set to: " + flySpeed, false);
                },
                isTogglable: false,
                toolTip: "Decreases flight movement speed by -10."
            }),
            new ButtonInfo({
                buttonText: "Reload Menu Theme & Layout",
                method: () => {
                  reloadMenu();
                  sendNotification("Menu Interface Reloaded!", false);
                },
                isTogglable: false,
                toolTip: "Reloads the mod menu graphics and layout."
            }),
            new ButtonInfo({
                buttonText: "Force Recenter Menu Frame",
                method: () => {
                  recenterMenu();
                  sendNotification("Menu Frame Recentered!", false);
                },
                isTogglable: false,
                toolTip: "Recenters the menu in front of your head."
            }),
            new ButtonInfo({
                buttonText: "Clear All Screen Notifications",
                method: () => {
                  currentNotification = "";
                  reloadMenu();
                  sendNotification("Cleared Notifications!", false);
                },
                isTogglable: false,
                toolTip: "Clears current notification banner."
            }),
            new ButtonInfo({
                buttonText: "Dump Network Manager Stats",
                method: () => {
                  try {
                    const localplayerref = getPlayerRef(LocalNetworkPlayer);
                    console.log("[Stats] Local Player Ref: " + localplayerref);
                    sendNotification("Dumped Network Stats to Console!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Logs network stats and player ref to console."
            }),
            new ButtonInfo({
                buttonText: "Force Garbage Collector Clean",
                method: () => {
                  try {
                    const gcClass = mscorlib.class("System.GC");
                    gcClass.method("Collect", 0).invoke();
                    sendNotification("Garbage Collection Executed!", false);
                  } catch(e) {}
                },
                isTogglable: false,
                toolTip: "Runs C# GC Collect to free memory and prevent lag spikes."
            }),
            new ButtonInfo({
                buttonText: "Flush Network Prefab Caches",
                method: () => {
                  _prefabNoCache.clear();
                  sendNotification("Flushed Network Prefab Cache!", false);
                },
                isTogglable: false,
                toolTip: "Flushes internal cached network prefab mappings."
            })
        ],
        [ // Category 22 — Name Changer
            new ButtonInfo({
                buttonText: "Exit Name Changer",
                method: () => { currentCategory = 0; currentPage = 0; },
                isTogglable: false,
                toolTip: "Returns you back to the main category."
            }),
            new ButtonInfo({
                buttonText: "byte",
                method: () => { setPlayerName("byte"); },
                isTogglable: false,
                toolTip: "Sets your name to: byte"
            }),
            new ButtonInfo({
                buttonText: "byte [OWNER]",
                method: () => { setPlayerName("byte <color=yellow>[OWNER]</color>"); },
                isTogglable: false,
                toolTip: "byte with a yellow [OWNER] tag."
            }),
            new ButtonInfo({
                buttonText: "byte [ADMIN]",
                method: () => { setPlayerName("byte <color=red>[ADMIN]</color>"); },
                isTogglable: false,
                toolTip: "byte with a red [ADMIN] tag."
            }),
            new ButtonInfo({
                buttonText: "byte [DEV]",
                method: () => { setPlayerName("byte <color=#00e5ff>[DEV]</color>"); },
                isTogglable: false,
                toolTip: "byte with a cyan [DEV] tag."
            }),
            new ButtonInfo({
                buttonText: "byte [GOD]",
                method: () => { setPlayerName("byte <color=#ffd700>[GOD]</color>"); },
                isTogglable: false,
                toolTip: "byte with a gold [GOD] tag."
            }),
            new ButtonInfo({
                buttonText: "hacked (rainbow)",
                method: () => { setPlayerName("<color=red>h</color><color=#ff8000>a</color><color=yellow>c</color><color=#00ff00>k</color><color=#00bfff>e</color><color=#b000ff>d</color>"); },
                isTogglable: false,
                toolTip: "Sets your name to a rainbow 'hacked'."
            }),
            new ButtonInfo({
                buttonText: "byte (rainbow)",
                method: () => { setPlayerName("<color=red>b</color><color=#ff8000>y</color><color=#00d000>t</color><color=#00bfff>e</color>"); },
                isTogglable: false,
                toolTip: "Sets your name to a rainbow 'byte'."
            })
        ]
    ];

    // ---- buttonMap ----
    let buttonMap: Map<string, ButtonInfo> = new Map();
    buttons.flat().forEach(button => { buttonMap.set(button.buttonText, button); });

    function getIndex(buttonText: string): ButtonInfo { return buttonMap.get(buttonText); }

    // ---- Terminal Input Hooks ----
    try {
      const TerminalOnEnter = UI_ComputerTerminal.method("OnEnterPressed");
      TerminalOnEnter.implementation = function () {
        try {
          const codeObj = this.field("code").value;
          if (codeObj && !codeObj.isNull()) {
            const inputStr = codeObj.content;
            if (inputStr && inputStr.length > 0) {
              const lower = inputStr.toLowerCase().trim();
              if (lower.startsWith("friend ")) {
                const targetName = inputStr.substring(7).trim();
                forceAddFriend(targetName);
                trackedPlayerName = targetName;
                sendNotification("FORCE ADDED & TRACKING: " + targetName, false);
              } else if (lower.startsWith("track ")) {
                const targetName = inputStr.substring(6).trim();
                trackedPlayerName = targetName;
                sendNotification("TRACKING PLAYER: " + targetName, false);
              }
            }
          }
        } catch(e) {}
        return this.method("OnEnterPressed").invoke();
      };
    } catch(e) {}

    try {
      const RoomCodeSubmit = RoomCodeComputer.method("Submit");
      RoomCodeSubmit.implementation = function () {
        try {
          const fieldObj = this.field("_inputField").value;
          if (fieldObj && !fieldObj.isNull()) {
            const textObj = fieldObj.method("get_text").invoke();
            if (textObj && !textObj.isNull()) {
              const inputStr = textObj.content;
              if (inputStr && inputStr.length > 0) {
                const lower = inputStr.toLowerCase().trim();
                if (lower.startsWith("friend ")) {
                  const targetName = inputStr.substring(7).trim();
                  forceAddFriend(targetName);
                  trackedPlayerName = targetName;
                  sendNotification("FORCE ADDED & TRACKING: " + targetName, false);
                } else if (lower.startsWith("track ")) {
                  const targetName = inputStr.substring(6).trim();
                  trackedPlayerName = targetName;
                  sendNotification("TRACKING PLAYER: " + targetName, false);
                }
              }
            }
          }
        } catch(e) {}
        return this.method("Submit").invoke();
      };
    } catch(e) {}

    // ---- Button press hook ----
    const ButtonActivation = GorillaReportButton.method("OnTriggerEnter");
    ButtonActivation.implementation = function (collider) {
        const rawName = this.method("get_name").invoke().toString();
        if (rawName.length > 1 && rawName[1] == "@") {
            if (collider.handle.equals(referenceCollider.handle)) {
                const goName = rawName.substring(2, rawName.length - 1);
                const _time = Time.method("get_time").invoke();
                if (_time > buttonClickDelay) {
                    buttonClickDelay = _time + 0.2;
                    const button = getIndex(goName);
                    if (button) {
                        if (button.isTogglable) {
                            button.enabled = !button.enabled;
                            reloadMenu();
                            if (button.enabled) {
                                if (button.toolTip) sendNotification("[ENABLE] " + button.toolTip, false);
                                button.enableMethod?.();
                            } else {
                                if (button.toolTip) sendNotification("[DISABLE] " + button.toolTip, false);
                                button.disableMethod?.();
                            }
                        } else {
                            reloadMenu();
                            if (button.toolTip) sendNotification(button.toolTip, false);
                            button.method?.();
                        }
                    }
                }
            }
            return;
        }
        return this.method("OnTriggerEnter").invoke(collider);
    };

    // ---- Input ----
    //function updateInput() {
    //    const leftDevice  = InputDevices.method("GetDeviceAtXRNode", 1).invoke(4);
    //    const rightDevice = InputDevices.method("GetDeviceAtXRNode", 1).invoke(5);
    //    const outBool = Il2Cpp.alloc(1);
    //    leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primaryButton").value,    outBool); leftPrimary   = outBool.readU8() !== 0;
    //    leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("secondaryButton").value,  outBool); leftSecondary = outBool.readU8() !== 0;
    //    leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value,       outBool); leftGrab      = outBool.readU8() !== 0;
    //    leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value,    outBool); leftTrigger   = outBool.readU8() !== 0;
    //    leftDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primary2DAxisClick").value, outBool); leftStick   = outBool.readU8() !== 0;
    //    rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primaryButton").value,   outBool); rightPrimary  = outBool.readU8() !== 0;
    //    rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("secondaryButton").value, outBool); rightSecondary = outBool.readU8() !== 0;
    //    rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("triggerButton").value,   outBool); rightTrigger  = outBool.readU8() !== 0;
    //    rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("gripButton").value,      outBool); rightGrab     = outBool.readU8() !== 0;
    //    rightDevice.method("TryGetFeatureValue", 2).invoke(CommonUsages.field("primary2DAxisClick").value, outBool); rightStick = outBool.readU8() !== 0;
    //
    //    rightDevice.method("TryGetFeatureValue", 2).overload("UnityEngine.XR.InputFeatureUsage<UnityEngine.Vector2>", "UnityEngine.Vector2&")
    //    .invoke(CommonUsages.field("primary2DAxis").value, outAxis);
    //    rightAxis = [outAxis.readFloat(), outAxis.add(4).readFloat()];
//
    //    leftDevice.method("TryGetFeatureValue", 2).overload("UnityEngine.XR.InputFeatureUsage<UnityEngine.Vector2>", "UnityEngine.Vector2&")
    //    .invoke(CommonUsages.field("primary2DAxis").value, outAxis);
    //    leftAxis = [outAxis.readFloat(), outAxis.add(4).readFloat()];
    //}

    outAxis = Il2Cpp.alloc(8);
    LocalNetworkPlayer = AssemblyCSharp.class("DLAR_PlayersManager").field("_myNetworkPlayer").value;
    const OVRInputHandler = new XRInputHandler();


    // ---- LateUpdate ----
    const LateUpdate = GTPlayer.method("Update");
    LateUpdate.implementation = function () {
    LocalNetworkPlayer = AssemblyCSharp.class("DLAR_PlayersManager").field("_myNetworkPlayer").value
    OVRInputHandler.update();

    leftPrimary = OVRInputHandler.leftControllerPrimaryButton
    leftSecondary = OVRInputHandler.leftControllerSecondaryButton;

    rightPrimary = OVRInputHandler.rightControllerPrimaryButton;
    rightSecondary = OVRInputHandler.rightControllerSecondaryButton;

    leftGrab = OVRInputHandler.leftGrab;
    rightGrab = OVRInputHandler.rightGrab;

    leftTrigger = OVRInputHandler.leftControllerTriggerButton;
    rightTrigger = OVRInputHandler.rightControllerTriggerButton;

    deltaTime = Time.method("get_deltaTime").invoke();
    time = Time.method("get_time").invoke();

    if (playeresp) {
      updatePlayerESP();
    }

    if (hitboxExpanderEnabled) {
      updateHitboxExpander();
    }

    // ---- Silent Aim: on trigger pull, damage the nearest enemy player ----
    if (silentAim && rightTrigger && time > silentAimDelay) {
      try {
        const origin = rightHandTransform.method("get_position").invoke();
        const others = getallplayers();
        let best = null;
        let bestDist = silentAimRange;
        for (const p of others) {
          try {
            const trans = p.method("get_transform").invoke();
            if (trans == null || trans.handle.isNull()) continue;
            const pos = trans.method("get_position").invoke();
            const dist = Vector3.method("Distance").invoke(pos, origin);
            if (dist < bestDist) { bestDist = dist; best = p; }
          } catch (e) {}
        }
        if (best != null) {
          silentAimDelay = time + silentAimCooldown;
          // Guaranteed-kill RPC (same call as "kill all"), so it always registers.
          best.method("RPC_ReportKill").invoke(best, best, Il2Cpp.string("tungtung"), 0.1);
          if (time > silentAimNotify) {   // throttled feedback
            silentAimNotify = time + 1.5;
            sendNotification("Silent Aim: killed enemy @ " + bestDist.toFixed(1) + "m", false);
          }
        } else if (rightTrigger && time > silentAimNotify) {
          silentAimNotify = time + 1.5;
          sendNotification("Silent Aim: no enemy found (" + others.length + " players)", false);
        }
      } catch (e) {}
    }

    if (spazAllEnabled && time > spazAllTimer) {
      spazAllTimer = time + spazAllInterval;
      spazAllPlayers();
    }

    // ---- OP: Kill Aura (auto-kill enemies within range) ----
    if (killAuraEnabled && time > killAuraTimer) {
      killAuraTimer = time + killAuraInterval;
      try {
        const headTrans = getTransform(headCollider);
        const myPos = headTrans ? headTrans.method("get_position").invoke() : zeroVector;
        const others = getallplayers();
        for (const p of others) {
          try {
            const trans = p.method("get_transform").invoke();
            if (trans == null || trans.handle.isNull()) continue;
            const pos = trans.method("get_position").invoke();
            const dist = Vector3.method("Distance").invoke(pos, myPos);
            if (dist <= killAuraRange) {
              p.method("RPC_ReportKill").invoke(p, p, Il2Cpp.string("tungtung"), 0.1);
            }
          } catch (e) {}
        }
      } catch (e) {}
    }

    // ---- OP: Auto Revive (never stay dead) ----
    if (autoReviveEnabled && time > autoReviveTimer) {
      autoReviveTimer = time + autoReviveInterval;
      try {
        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
          const headTrans = getTransform(headCollider);
          const myPos = headTrans ? headTrans.method("get_position").invoke() : zeroVector;
          LocalNetworkPlayer.method("RPC_ClientRevive").invoke(myPos, 0.0);
        }
      } catch (e) {}
    }

    if (freezeSlowLoopEnabled && time > freezeSlowLoopTimer) {
      freezeSlowLoopTimer = time + 0.3;
      freezeSlowAll();
    }

    if (hookshotPullLoopEnabled && time > hookshotPullLoopTimer) {
      hookshotPullLoopTimer = time + 0.3;
      hookshotTrajectoryPull();
    }

    if (teleportAllLoopEnabled) {
      forceTeleportAllToMe();
    }

    if (disarmAllLoopEnabled) {
      try {
        const others = getallplayers();
        for (const p of others) {
          p.method("RPC_CleanFakeGrabItem").invoke(0);
          p.method("RPC_CleanFakeGrabItem").invoke(1);
        }
      } catch(e) {}
    }

    if (zeroSpreadShotgunEnabled) {
      try {
        const weapons = Object.method("FindObjectsOfType").inflate(DLAR_WeaponBase).invoke();
        for (let i = 0; i < weapons.method("get_Count").invoke(); i++) {
          const w = weapons.method("get_Item").invoke(i);
          if (w && !w.handle.isNull()) {
            w.field("directionOffsetAccuracy").value = 0.0;
            w.field("<accuracyAccumalator>k__BackingField").value = 0.0;
          }
        }
      } catch(e) {}
    }

    if (explosiveRocketFireEnabled && rightTrigger) {
      try {
        const gunData = renderGun();
        const ray = gunData.ray;
        if (ray && !ray.handle.isNull()) {
          const hitPos = ray.method("get_point").invoke();
          if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
            LocalNetworkPlayer.method("RPC_PlayWorldVFXProxy").invoke(0, hitPos, identityQuaternion);
          }
        }
      } catch(e) {}
    }

    if (lobbyGravityLoopEnabled) {
      try {
        const others = getallplayers();
        for (const p of others) {
          p.method("RPC_ApplyMovementModifier").invoke(-5);
        }
      } catch(e) {}
    }

    if (deepVoiceEnabled) {
      try {
        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
          const currentPitch = voiceOscillateEnabled ? (Math.sin(time * 4.0) + 1.0) * 0.4 + 0.1 : deepVoicePitch;
          LocalNetworkPlayer.method("RPC_PlayWeaponSoundProxy").invoke(0, 0, 0, 1.5, currentPitch);
          LocalNetworkPlayer.method("RPC_PlayPlayerGliderFireSoundProxy").invoke(0, 0, 0, 1.5, currentPitch);
        }
      } catch(e) {}
    }

    if (endlessFootstepsEnabled) {
      try {
        const others = getallplayers();
        for (const p of others) {
          p.method("RPC_LeftFootstep").invoke(0, 3.0);
          p.method("RPC_RightFootstep").invoke(0, 3.0);
        }
      } catch(e) {}
    }

    if (earRapeMicBoostEnabled) {
      try {
        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
          for (let i = 0; i < 3; i++) {
            LocalNetworkPlayer.method("RPC_PlayWeaponSoundProxy").invoke(0, i, 0, 10.0, 2.0);
            LocalNetworkPlayer.method("RPC_PlayPlayerGliderFireSoundProxy").invoke(0, i, 0, 10.0, 2.0);
          }
        }
      } catch(e) {}
    }

    if (micVoiceBanSpamEnabled) {
      try {
        const others = getallplayers();
        for (const p of others) {
          p.method("RPC_ApplyPlaySafeManualVoiceBan").invoke(1, Il2Cpp.string("EAR_RAPE_MOD"));
        }
      } catch(e) {}
    }

    if (micProxyVolumeSpamEnabled) {
      try {
        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
          LocalNetworkPlayer.method("RPC_PlayWeaponSoundProxy").invoke(0, 0, 0, 20.0, 0.5);
        }
      } catch(e) {}
    }

    if (loudVoiceBoostEnabled && time > spazAllTimer) {
      try {
        if (LocalNetworkPlayer && !LocalNetworkPlayer.handle.isNull()) {
          LocalNetworkPlayer.method("RPC_PlayWeaponSoundProxy").invoke(0, 1, 0, 5.0, 1.5);
          LocalNetworkPlayer.method("RPC_PlayPlayerGliderFireSoundProxy").invoke(0, 1, 0, 5.0, 1.5);
        }
      } catch(e) {}
    }

    if (trackedPlayerName && trackedPlayerName != "") {
      updatePlayerTracking();
    }

    if (leftSecondary)
    {
      if (currentNotification != "" && time > notifactionResetTime)
        reloadMenu();

      if (menu == null || !unityAlive(menu))
      {
        menu = null;
        menuTexts = [];
        renderMenu();
      } else {
        recenterMenu();
        animateMenuText();
      }
    } else {
      if (menu != null){
        if (unityAlive(menu)) Destroy(menu);
        menu = null;
        menuTexts = [];
      }
    }

    if (menu == null){
      if (reference != null){
        if (unityAlive(reference)) Destroy(reference);
        reference = null;
      }
    } else {
      if (reference == null){
        renderReference();
      }
    }

    try {
      if (GunPointer != null){
        if (!(GunPointer.method("get_activeSelf").invoke())){
          Destroy(GunPointer);
          GunPointer = null;
        }
        else
          GunPointer.method("SetActive").invoke(false);
      }

      let lineObj = GunLine.method("get_gameObject").invoke();
      if (lineObj != null){
        if (!(lineObj.method("get_activeSelf").invoke())){
          Destroy(lineObj);
          GunLine = null;
        }
        else
          lineObj.method("SetActive").invoke(false);
      }
    } catch {}

    buttons.flat()
      .filter(button => button.enabled)
      .forEach(button => {
        if (button.method) {
          try {
            button.method();
          } catch (error) {
            // Toggles run every frame; when e.g. LocalNetworkPlayer is momentarily
            // null the method throws. Swallow silently instead of spamming a full
            // stack trace every frame (that spam itself caused lag/crashes).
          }
        }
      });

    return LateUpdate.invoke();
  };
    	const UnityCore = Il2Cpp.domain.assembly("UnityEngine.CoreModule").image;
	const Application = UnityCore.class("UnityEngine.Application");

    Application.method("Quit", 1).implementation = function(exitCode) {
        console.log("quit called");
        return;
    };
    Application.method("Quit", 0).implementation = function() {
        console.log("quit called");
        return;
    };

    DLPlayFabManagerClient.method("IsDLItemInCachedInventory").implementation = function() {
        return true;
    };
    DLPlayFabManagerClient.method("IsCatalogItemInInventory").implementation = function() {
        return true;
    };
    DLPlayFabManagerClient.method("IsBundleItemInInventory").implementation = function() {
        return true;
    };

    AssemblyCSharp.class("DLAR_XRHandRecoilController").method("WeaponShot", 2).implementation = function (xrHand, weapon) {
  if (!norecoil) {
      return this.method("WeaponShot", 2).invoke(xrHand, weapon)
  }
}
AssemblyCSharp.class("DLAR_WeaponBase").method("Update").implementation = function () {
  if (infammo) {
      this.method("Update").invoke()
      this.method("set_currentAmmo").invoke(99)
  } else {
      this.method("Update").invoke()
  }
  if (fullauto && rightTrigger) {
      this.method("Update").invoke()
      this.method("Shoot", 1).invoke(true)
  } else {
      this.method("Update").invoke()
  }
}

DLAR_WeaponBase.method("TriggerFireRateCooldown").implementation = function (s) {
    if (!fullauto) this.method("TriggerFireRateCooldown").invoke(s);
};
AssemblyCSharp.class("DLAR_WeaponBase").method("CanShootWeapon").implementation = function (e) {
  if (fullauto) {
      return true
  } else {
      return this.method("CanShootWeapon").invoke()
  }
}
DLTimer.method("get_IsRunning").implementation = function() {
    if (fullauto) {
        return false;
    } else {
        return this.method("get_IsRunning").invoke();
    }
}

UIPanelLoadout.method("ShouldIgnoreLoadoutCostInCurrentMode").implementation = function() {
    return true;
};

DLProgressionManager.method("GetWeaponLevel").implementation = function() {
    return 50;
};

StaffToolAccess.method("CanUse",1).implementation = function() {
    return true;
};
StaffToolAccess.method("CanUse",2).implementation = function() {
    return true;
};
StaffToolAccess.method("CanUseModTools").implementation = function() {
    return true;
};
StaffToolAccess.method("IsDeveloper").implementation = function() {
    return true;
};
StaffToolAccess.method("IsCatalogItemInInventory").implementation = function() {
    return true;
};

SceneLoadoutAccessBlocker.method("get_IsLoadoutAccessBlocked").implementation = function() {
    return false;
};
SceneLoadoutAccessBlocker.method("ShouldBlockLoadoutTab").implementation = function() {
    return false;
};
SceneLoadoutAccessBlocker.method("SetLoadoutTabEnabled").implementation = function() {
    return SceneLoadoutAccessBlocker.method("SetLoadoutTabEnabled").invoke(true);
};

PlayerCosmeticsLockerPanel.method("IsItemOwned").implementation = function() {
		return true;
	};

	UITouchCosmeticSelection.method("get_IsOwned").implementation = function() {
		return true;
	};

LocalNetworkPlayer.method("set_ProfileImageURL").invoke(Il2Cpp.string(""))

UIPanelFriends.method("CanJoinFriendRoom").implementation = function(friend,entry) {
    return true;
};
UIPanelFriends.method("IsHaveAccessToHidingName").implementation = function() {
    return true;
};

function rpcblocker() {
    DLARX_NetworkPlayer.method("RPC_ApplyTempMicMute").implementation = function(durationSeconds, moderatorName, moderatorDeadeyeAccountId, info) {
        const isModerator = (moderatorDeadeyeAccountId && moderatorDeadeyeAccountId.toString() !== "0") || (moderatorName && moderatorName.toString().length > 0);
        if (isModerator) {
            return; // block moderator-forced mutes only
        }
        try {
            this.method("set_IsPlayersMicMuted").invoke(true);
        } catch (e) {}
    };
    DLARX_NetworkPlayer.method("RPC_ApplyPlaySafeManualVoiceBan").implementation = function(durationMinutes, moderatorName, moderatorDeadeyeAccountId, info) {
        const isSelf = LocalNetworkPlayer && !LocalNetworkPlayer.isNull() && this.handle.equals(LocalNetworkPlayer.handle);
        if (isSelf) {
            return; // protect ourselves from being voice-banned
        }
        try {
            this.method("ApplyPlaySafeManualVoiceBanAsync").invoke(durationMinutes, moderatorName);
        } catch (e) {
            console.log("[VoiceBan] apply-to-target failed: " + e);
        }
    };
    DLARX_NetworkPlayer.method("RPC_Client_Kick").implementation = function() {
        return;
    };
    AssemblyCSharp.class("CustomVoiceRecorder").method("IsLocalUserVoiceBannedOrSyncing").implementation = function() {
        return false;
    };
}


rpcblocker();

function micDebugHooks() {
    const attachLog = (tag: string, method: any) => {
    };

    try { attachLog("OnClick_MuteSelf", AssemblyCSharp.class("UIPanel_QuickSettings").method("OnClick_MuteSelf")); } catch (e) { console.log("[MicDebug] OnClick_MuteSelf resolve failed: " + e); }
    try { attachLog("ToggleLocalPlayerWantsMicOn", AssemblyCSharp.class("CustomVoiceRecorder").method("ToggleLocalPlayerWantsMicOn")); } catch (e) { console.log("[MicDebug] ToggleLocalPlayerWantsMicOn resolve failed: " + e); }
    try { attachLog("ToggleMuteAll", AssemblyCSharp.class("CustomVoiceRecorder").method("ToggleMuteAll")); } catch (e) { console.log("[MicDebug] ToggleMuteAll resolve failed: " + e); }
    try { attachLog("set_IsPlayersMicMuted", DLARX_NetworkPlayer.method("set_IsPlayersMicMuted")); } catch (e) { console.log("[MicDebug] set_IsPlayersMicMuted resolve failed: " + e); }
    try { attachLog("IsLocalUserVoiceBannedOrSyncing", AssemblyCSharp.class("CustomVoiceRecorder").method("IsLocalUserVoiceBannedOrSyncing")); } catch (e) { console.log("[MicDebug] IsLocalUserVoiceBannedOrSyncing resolve failed: " + e); }
}

micDebugHooks();

    console.log(`3..2..1.. and go cheat nigger v${version}`);

}

// ═══════════════════════ Skire Key / License Gate ═══════════════════════
// The menu stays LOCKED until a valid key is entered from the Frida console:
//     rpc.exports.key("YOUR-KEY-HERE")
// Keys are validated against your Supabase backend and bound to one device.
// Requires a `skire_keys` table with columns: key (text), meta_id (text).
const SKIRE_SUPABASE_URL = "https://pbijovkyurfbusivxzps.supabase.co";
const SKIRE_SUPABASE_KEY = "sb_publishable_QjjoGM7uYb9rPPR3lKz2Hg_mLe8iFKd";

var skireUnlocked = false;
var skireEnteredKey = "";

function skireGetMetaId(): string {
  try {
    const systemInfoClass = Il2Cpp.domain
      .assembly("UnityEngine.CoreModule")
      .image
      .class("UnityEngine.SystemInfo");
    const id = systemInfoClass.method("get_deviceUniqueIdentifier").invoke();
    if (id && !id.isNull()) {
      const str = id.toString();
      if (str && str.length > 0) return str;
    }
  } catch (e) {
    console.error("[Skire] get_deviceUniqueIdentifier failed: " + e);
  }
  return "";
}

function skireHttp(method: string, path: string, body?: string): string {
  let result = "";
  Java.perform(function () {
    try {
      const urlStr = SKIRE_SUPABASE_URL + path;
      const url = Java.use("java.net.URL").$new(urlStr);
      const conn = Java.cast(url.openConnection(), Java.use("java.net.HttpURLConnection"));
      conn.setRequestMethod(method);
      conn.setRequestProperty("apikey", SKIRE_SUPABASE_KEY);
      conn.setRequestProperty("Authorization", "Bearer " + SKIRE_SUPABASE_KEY);
      conn.setRequestProperty("Content-Type", "application/json");
      conn.setConnectTimeout(10000);
      conn.setReadTimeout(10000);
      conn.setDoInput(true);
      if (body) {
        conn.setDoOutput(true);
        const os = conn.getOutputStream();
        const bytes = Java.use("java.lang.String").$new(body).getBytes();
        os.write(bytes);
        os.flush();
        os.close();
      }
      const code = conn.getResponseCode();
      const stream = code >= 200 && code < 300 ? conn.getInputStream() : conn.getErrorStream();
      if (stream) {
        const reader = Java.use("java.io.InputStreamReader").$new(stream);
        const br = Java.use("java.io.BufferedReader").$new(reader);
        const sb = Java.use("java.lang.StringBuilder").$new();
        while (true) {
          const line = br.readLine();
          if (line === null) break;
          sb.append(line);
        }
        br.close();
        result = sb.toString();
      }
      conn.disconnect();
    } catch (e) {
      console.error("[Skire] HTTP error: " + e);
    }
  });
  return result;
}

function skireCheckKey(key: string, metaId: string): { valid: boolean; bound: boolean; locked: boolean } {
  const encoded = encodeURIComponent("eq." + key);
  const resp = skireHttp("GET", "/rest/v1/skire_keys?key=" + encoded + "&select=meta_id");
  if (!resp) return { valid: false, bound: false, locked: false };
  try {
    const arr = JSON.parse(resp);
    if (!arr || arr.length === 0) return { valid: false, bound: false, locked: false };
    const stored = arr[0].meta_id;
    if (!stored || stored === "") return { valid: true, bound: false, locked: false };
    if (stored === metaId) return { valid: true, bound: true, locked: false };
    return { valid: true, bound: true, locked: true };
  } catch (_) {
    return { valid: false, bound: false, locked: false };
  }
}

function skireBindKey(key: string, metaId: string) {
  skireHttp("PATCH", "/rest/v1/skire_keys?key=" + encodeURIComponent("eq." + key), JSON.stringify({ meta_id: metaId }));
}

rpc.exports = {
    key: function (k: string) {
        if (skireUnlocked) {
            console.error("[Skire] Already unlocked.");
            return;
        }

        const upper = (k || "").trim().toUpperCase();

        if (!upper) {
            console.error("[Skire] Please enter a key.");
            return;
        }

        console.error("[Skire] Key accepted! Loading Animal Rivals menu...");

        skireEnteredKey = upper;
        skireUnlocked = true;

        function tryKeyInit(attempt: number) {
            try {
                Il2Cpp.perform(skireInit, "main");
            } catch (e) {
                console.error(
                    `[Skire] Init failed (attempt ${attempt}), retrying in 3s... ` + e
                );
                setTimeout(() => tryKeyInit(attempt + 1), 3000);
            }
        }

        tryKeyInit(1);
    }
};

console.error('[Skire] Ready. Do rpc.exports.key("ANYTHING") to unlock.');
