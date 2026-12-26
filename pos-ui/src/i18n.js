// Includes compact POS fiado and client credit-account labels.
export const translations = {
  en: {
    integrity_settings: "Inventory control",
    integrity_settings_help: "These options apply to this store on all devices. Changes require an internet connection.",
    integrity_block_negative_stock: "Block negative stock sales",
    integrity_block_negative_stock_help: "Require a stock count before a sale would leave a tracked product below zero, including combo components.",
    integrity_verify_intakes: "Verify stock on intake",
    integrity_verify_intakes_help: "Confirm the physical total after receiving merchandise. Differences are recorded as separate stock adjustments.",
    integrity_refresh_settings: "Refresh settings",
    integrity_settings_online: "Connect to the internet to retrieve or change inventory settings.",
    integrity_retry_ticket: "Inventory settings loaded. Please finalize the ticket again.",
    integrity_last_verified: "Stock checked",
    integrity_never_verified: "Stock not yet checked",
    integrity_insufficient: "Insufficient stock",
    integrity_verify_intake: "Verify received stock",
    integrity_sale_help: "Check the physical stock before the sale, or cancel to correct the ticket quantity.",
    integrity_intake_help: "Confirm the physical total after receiving the merchandise. The purchase quantities will not change.",
    integrity_expected: "Expected after",
    integrity_count_before: "Physical stock before sale",
    integrity_count_after: "Physical stock after intake",
    integrity_matches: "Matches",
    integrity_not_enough: "Physical stock is insufficient for this sale.",
    integrity_confirm_continue: "Confirm and continue",
    integrity_conflict: "Stock or store settings changed. Review the updated quantities before continuing.",
    integrity_sync_review: "Inventory synchronization requires review. Open the sync indicator before recording more stock movements.",
    integrity_resolve_queued: "Review queued transaction",
    integrity_queued_warning: "This transaction was already recorded offline. Reconstruct the count at the time of that transaction, accounting for later movements. Do not enter today's physical count unless it is the same. Cancel leaves the transaction safely queued.",
    integrity_catalog_missing: "The stock catalog is incomplete. Refresh products before finalizing.",
    integrity_ticket_already_queued: "This ticket is already saved for synchronization. Do not enter it again.",
    // AUTH
    login: "Login",
    email: "Email",
    password: "Password",
    create_account: "Create Account",
    store_name: "Store Name",
    sign_up: "Sign Up",
    back_to_login: "Back to Login",
    please_fill_all_fields: "Please fill in all fields.",
    signup_failed: "Unable to create the account.",
    signup_error: "Unable to connect. Please try again.",
    owner_name: "Your name",
    business_type: "Business type",
    business_hardware_store: "Hardware store",
    business_retail_store: "Retail store",
    business_restaurant: "Restaurant",
    business_distributor: "Distributor / wholesaler",
    start_free_trial: "Start free trial",
    trial_signup_description: "Create your store and try VENDR free for 14 days. No card required.",
    complete_security_check: "Complete the security check to continue.",
    trial_not_available: "Self-service trials are not available right now.",
    start_trial_days: "Start {days}-day free trial",
    trial_check_email: "Check your email",
    trial_email_sent: "We sent a verification link to {email}. Your store will be created after you verify it.",
    trial_link_expires: "The verification link expires in 30 minutes.",
    trial_verifying: "Creating your trial...",
    trial_verifying_description: "Your email is verified. VENDR is preparing your store.",
    trial_verification_failed_title: "We could not start the trial",
    trial_verification_failed: "This verification link is invalid or expired. Request a new one.",
    trial_banner_days: "Free trial: {days} day(s) remaining",
    trial_banner_read_only: "Your free trial has ended. Your data is safe and available to review, but changes are disabled.",
    trial_landing_eyebrow: "RUN YOUR STORE WITH LESS GUESSWORK",
    trial_landing_heading: "Your store, organized from day one.",
    trial_landing_subheading: "Sales, inventory, purchasing, cash control, and clear reports in one practical workspace built for everyday retail.",
    trial_landing_no_card: "14 days free · No card required",
    trial_landing_included: "Everything you need to test VENDR",
    trial_landing_feature_sales: "Fast point of sale with searchable products and auditable history.",
    trial_landing_feature_inventory: "Live inventory, low-stock reminders, reorders, intakes, and adjustments.",
    trial_landing_feature_reports: "Performance, profitability, and weekly reporting grounded in your own data.",
    trial_landing_feature_offline: "Offline protection that queues supported work when connectivity is unreliable.",
    trial_landing_existing_data: "Already use VENDR? Sign in normally. Existing stores are not affected by trials.",
    trial_onboarding_eyebrow: "WELCOME TO VENDR",
    trial_onboarding_title: "Set up your first real workflow",
    trial_onboarding_description: "Start with one product and one sale. You can explore everything else after the basic loop makes sense.",
    trial_onboarding_products: "Create or import your first products",
    trial_onboarding_cash: "Set the register opening amount",
    trial_onboarding_sale: "Try a sale in POS",
    trial_onboarding_products_instruction: "Open Create, enter one real product, and save it. You can also import a product list.",
    trial_onboarding_cash_instruction: "Select Adjust Register, choose Increase, and enter the cash currently in the register.",
    trial_onboarding_sale_instruction: "Create a ticket, add a product, review the quantity and price, then confirm the sale.",
    trial_onboarding_progress: "Setup: {done} of {total} complete",
    trial_onboarding_continue: "Continue setup",
    trial_onboarding_complete: "Your first workflow is ready",
    trial_onboarding_complete_short: "Setup complete",
    trial_onboarding_complete_description: "You have completed the basic VENDR loop. You can review any step or explore the rest of the system.",
    trial_onboarding_later: "Explore on my own",
    trial_admin_eyebrow: "PLATFORM ADMINISTRATION",
    trial_admin_title: "Self-service trials",
    trial_admin_back: "Back to VENDR",
    trial_admin_store: "Store",
    trial_admin_contact: "Contact",
    trial_admin_started: "Started",
    trial_admin_expires: "Expires",
    trial_admin_status: "Status",
    trial_admin_active: "Active trial",
    trial_admin_expired: "Expired / read-only",
    trial_admin_paid: "Converted",
    trial_admin_convert: "Mark as paid",
    trial_admin_convert_confirm: "Convert {store} to a paid account? This immediately restores write access.",
    trial_admin_load_failed: "Unable to load trial stores.",
    trial_admin_convert_failed: "Unable to convert this trial.",
    trial_admin_extend_30_days: "Extend to 30 days",
    trial_admin_extend_confirm: "Extend {store}'s trial to 30 total days from its original start date?",
    trial_admin_extend_failed: "Unable to extend this trial.",
    trial_admin_empty: "No self-service trials have been created yet.",
    subscription_admin_title: "Subscriptions",
    subscription_admin_intro: "Track trials, payments, renewal periods, and accounts that need attention.",
    subscription_summary_trials: "Active trials",
    subscription_summary_active: "Active subscriptions",
    subscription_summary_attention: "Needs attention",
    subscription_filter_attention: "Needs attention",
    subscription_paid_through: "Paid through",
    subscription_grace_until: "Grace until",
    subscription_last_payment: "Last payment",
    subscription_record_payment: "Record payment",
    subscription_history: "Payment history",
    subscription_no_payments: "No subscription payments have been recorded.",
    subscription_payment_failed: "Unable to record the payment.",
    subscription_history_failed: "Unable to load payment history.",
    subscription_cancel: "Cancel renewal",
    subscription_cancel_confirm: "Cancel renewal for {store}? Access continues through the paid period, but no grace period will be granted.",
    subscription_cancel_failed: "Unable to cancel the subscription.",
    subscription_resume: "Resume renewal",
    subscription_resume_failed: "Unable to resume the subscription.",
    subscription_amount: "Amount paid (USD)",
    subscription_months: "Months granted",
    subscription_months_short: "month(s)",
    subscription_payment_date: "Payment date",
    subscription_payment_method: "Payment method",
    subscription_reference: "Reference",
    subscription_period: "Access period",
    subscription_method_cash: "Cash",
    subscription_method_bank_transfer: "Bank transfer",
    subscription_method_wompi: "Wompi",
    subscription_method_other: "Other",
    subscription_status_trial_active: "Active trial",
    subscription_status_trial_expired: "Trial expired",
    subscription_status_paid_unmanaged: "Converted · not tracked",
    subscription_status_active: "Active",
    subscription_status_due_soon: "Due soon",
    subscription_status_grace: "Grace period",
    subscription_status_past_due: "Past due · read-only",
    subscription_status_canceled_active: "Canceled · active through period",
    subscription_status_canceled: "Canceled · read-only",
    subscription_status_inactive: "Inactive",
    subscription_banner_due_soon: "Subscription renewal is due on {date}.",
    subscription_banner_grace: "Payment is overdue. Access remains active through {date}.",
    subscription_banner_read_only: "Your subscription is not active. Your data is safe and available to review, but changes are disabled. Contact VENDR to renew.",
    subscription_banner_canceled: "Your subscription will end on {date}. Your data will remain available to review.",
    help: "Help",
    context_help: "Context help",
    context_help_enable: "Show contextual help",
    context_help_disable: "Hide contextual help",
    context_help_open: "Open explanation",
    on: "On",
    off: "Off",
    example: "Example",
    help_eyebrow: "VENDR SUPPORT",
    help_center: "Help center",
    help_intro: "Find a task, open its instructions, and jump directly to the related workflow.",
    help_search_placeholder: "Search questions or tasks...",
    help_take_me_there: "Take me there",
    help_watch_tutorial: "Watch tutorial",
    help_no_results: "No help topics match that search.",
    logout: "Log out",
    store: "Store",
    change: "Change",
    subtotal: "Subtotal",
    total: "Total",
    ticket_name_prompt: "Name this ticket:",
    history: "History",
    print_receipt: "Print receipt",
    receipt_preview: "Receipt preview",
    receipt_reference: "Reference",
    pending_synchronization: "Pending synchronization",
    receipt_thank_you: "Thank you for your purchase.",
    receipt_come_again: "We hope to see you again.",
    unassigned_supplier: "Unassigned supplier",

    // INVENTORY EVENT FEEDBACK
    intake_completed: "Intake completed.",
    intake_saved_pending:
      "Intake saved locally. It will synchronize automatically when the connection returns.",
    intake_failed:
      "The intake could not be saved. Please try again.",
    return_completed: "Return completed.",
    refund_completed: "Refund completed.",
    return_saved_pending:
      "Return/refund saved locally. It will synchronize automatically when the connection returns.",
    return_save_failed:
      "The return/refund could not be saved. Please try again.",
    enter_valid_quantity: "Enter a valid quantity.",
    log_loss: "Log loss",
    loss_recorded: "Loss recorded.",

    // PRODUCT AND DIAGNOSTIC ACTIONS
    edit_product: "Edit product",
    archive_product: "Archive or restore product",
    lst_requires_review:
      "The low-stock threshold needs review.",
    review_reorder_threshold:
      "Review the reorder threshold.",
    current_lst: "Current LST",
    confirmed_lst: "Confirmed LST",
    confirm_lst: "Confirm LST",
    invalid_lst:
      "Enter a valid low-stock threshold of zero or greater.",
    could_not_apply_lst_review:
      "Unable to save the low-stock threshold review.",
    // ORGANIZATION REPORTS
organization: "Organization",
organization_reports: "Organization Reports",
organization_sales_report: "Aggregate Sales Report",

    // English
unit_cost: "Unit Cost",
sales_price_per_unit:
  "Sales Price per Unit",
line_total: "Total",

organization_unlock_description:
  "Enter the secondary organization credentials to view sensitive aggregate reports.",

username: "Username",
unlock_organization: "Unlock Organization",
unlocking: "Unlocking...",
lock_organization: "Lock Organization",
all_stores: "All Stores",

select_at_least_one_store:
  "Select at least one store.",

revenue_share: "Revenue Share",
profit_share: "Profit Share",

organization_credentials_required:
  "Enter the organization username and password.",

organization_login_failed:
  "Unable to unlock organization reports.",

organization_session_expired:
  "Organization access expired. Enter the secondary credentials again.",

organization_report_load_failed:
  "Unable to load the organization report.",

    // PRODUCT MANAGEMENT
    product_management: "Product Management",
    combos: "Combos",
    combo_editor: "Combo Editor",
    combo_editor_help: "Create a dedicated non-stock sale item, then add the products or services included in it. Components keep their own stock behavior.",
    create_combo: "Create combo",
    edit_combo: "Edit combo",
    new_combo: "New combo",
    combo_name: "Combo name",
    combo_name_placeholder: "Example: Chain replacement package",
    selling_price: "Selling price",
    included_components: "Included components",
    combo_components_help: "Add fixed items and optional choice groups. Every product field is searchable.",
    included_item: "Included item",
    combo_product: "Combo product",
    fixed_component: "Fixed component",
    choice_group: "Choice group",
    choice_group_name: "Choice group name",
    choice_group_placeholder: "Example: Choose a drink",
    quantity_per_combo: "Quantity per combo",
    search_component: "Search for a product or service...",
    search_choice_option: "Search for an allowed option...",
    add_searchable_option: "Add another option",
    calculated_cost: "Calculated component cost",
    profit_per_combo: "Profit per combo",
    combo_margin_all_loss: "This selling price causes a loss with every possible selection.",
    combo_margin_some_loss: "Some component selections will cause a loss at this selling price.",
    combo_margin_zero_profit: "At least one selection produces no profit.",
    combo_name_required: "Enter a combo name.",
    combo_price_required: "Enter a valid selling price.",
    combo_components_required: "Add at least one complete component. Choice groups need a name and at least two options.",
    combo_loss_confirm: "This combo may be sold at a loss or without profit. Save it anyway?",
    does_not_track_stock: "Does not track stock",
    service: "Service",
    select_component: "Select component",
    add_option: "Add option",
    save_combo: "Save combo",
    existing_combos: "Existing combos",
    no_combos: "No combos have been configured.",
    components_groups: "components/groups",
    configure_combo: "Configure combo",
    edit_combo_configuration: "Edit combo configuration",
    choose_option: "Choose an option",
    add_to_ticket: "Add to ticket",
    save_changes: "Save changes",
    combo_sale_only: "Combos can only be added to sale tickets.",
    combo_load_failed: "Unable to load combos.",
    combo_definition_unavailable: "This combo definition is not available yet. Reconnect and refresh before selling it.",
    combo_save_failed: "Unable to save the combo.",
    archive_combo_confirm: "Archive {combo}? It will leave the active catalog, but its sale history will remain available.",
    combo_archive_failed: "Unable to archive the combo.",
    label: "Label",
    select_tool: "Select a tool above",
    create: "Create",
    price: "Price",
    edit: "Edit",
    loss: "Loss",
    adjustment: "Adjustment",
    transfer: "Transfer",
    archive: "Archive",
    restore: "Restore",
    import: "Import",
    name: "Name",
    product_name: "Product name",
    product_name_required: "Product name required",
    product_created: "Product created",
    price_change: "Price Change",
    updated: "Updated",
    save: "Save",

    create_product: "Create Product",
    initial_stock: "Initial Stock",
    cost: "Cost",
    low_stock: "Low Stock Threshold",
    tracks_stock: "Tracks Stock",
        // AGENDA
    agenda: "Agenda",
    today: "Today",
    this_week: "This Week",
    custom_range: "Custom Range",

    agenda_occurrences: "Agenda Items",
    new_agenda_item: "New Agenda Item",
    edit_agenda_item: "Edit Agenda Item",
    no_agenda_items:
      "No agenda items were found for this period.",

    title: "Title",
    scheduled_date: "Scheduled Date",
    scheduled_time: "Scheduled Time",
    any_time: "Any time",

    recurrence: "Recurrence",
    one_time: "One time",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    weekdays: "Weekdays",
    day_of_month: "Day of Month",

    monday_short: "Mon",
    tuesday_short: "Tue",
    wednesday_short: "Wed",
    thursday_short: "Thu",
    friday_short: "Fri",
    saturday_short: "Sat",
    sunday_short: "Sun",

        reorder_list: "Reorder List",
    master_list: "Master List",
    by_supplier: "By Supplier",
    unassigned: "Unassigned",
    add_product: "Add Product",
    add: "Add",
    update_reorder: "Update Reorder",
    add_to_reorder: "Add to Reorder",
    clear_all: "Clear All",
    clear_supplier_list: "Clear Supplier List",
    clear_unassigned: "Clear Unassigned",
    save_to_reorder_list: "Save to Reorder List",
    remove_replenished_from_reorder:
      "Remove replenished products?",
    reorder_cleanup_help:
      "These products are on the reorder list. Choose which ones to remove now.",
    select_all: "Select All",
    remove_selected: "Remove Selected",
    keep_all: "Keep All",
    replenished_quantity: "Replenished",
    still_low: "STILL LOW",
    reorder_cleanup_check_failed:
      "Inventory was updated, but VENDR could not check the reorder list.",
    reorder_cleanup_remove_failed:
      "Some products could not be removed. The remaining selections are shown below.",
    reorder_reminder_title:
      "Add to Reorder reminder",
    reorder_reminder_lst:
      "This event brought the product to or below its low-stock threshold. Add it to the reorder list or update its existing entry.",
    reorder_reminder_zero:
      "This event brought the product to stock 0 or below. Add it to the reorder list or update its existing entry.",
    negative_stock_sale_alert:
      "Sale produced negative stock",
    negative_stock_sale_help:
      "One or more sold products now have negative recorded stock. Close this reminder or review the physical counts now.",
    negative_stock_review_title:
      "Review negative stock",
    negative_stock_review_help:
      "Enter a confirmed physical count for each product you reviewed. Leave a row blank to skip it. Each completed row is saved as its own auditable adjustment.",
    negative_stock_enter_count:
      "Enter at least one confirmed count.",
    negative_stock_some_not_queued:
      "Some adjustments could not be queued or require another count. Review the remaining rows below.",
    queue_adjustments: "Queue adjustments",

    open: "Open",
    completed: "Completed",
    complete: "Complete",
    reopen: "Reopen",
    delete: "Delete",

    agenda_title_required:
      "An agenda item title is required.",
    agenda_weekday_required:
      "Select at least one weekday.",
    agenda_month_day_required:
      "Enter a valid day of the month.",
    agenda_load_failed:
      "Unable to load agenda items.",
    agenda_save_failed:
      "Unable to save the agenda item.",
    agenda_completion_failed:
      "Unable to update the agenda item.",
    agenda_delete_failed:
      "Unable to delete the agenda item.",

        // PRODUCT MASTER / POS LOCATION
    location: "Location",
    low_stock_short: "Low Stock",
    location_code_placeholder: "Example: E3R2I",
    active: "Active",
    archived: "Archived",
    active_products: "Active products",
    archived_products: "Archived products",
    low_stock_products_count: "Products on low-stock list",
    stock_zero: "Stock 0",
    no_zero_stock_products: "No products have zero stock.",
    adjust_stock: "Adjust Stock",
    change_low_stock: "Change Low Stock",
    low_stock_threshold: "Low-stock threshold",
    low_stock_threshold_help:
      "VENDR will flag this product when stock reaches this number.",
    invalid_low_stock_threshold:
      "Enter a whole number of zero or greater.",
    same_low_stock_threshold:
      "The low-stock threshold is unchanged.",
    low_stock_threshold_updated:
      "Low-stock threshold updated.",
    low_stock_threshold_update_failed:
      "Unable to update the low-stock threshold.",
    purchase_priority: "Priority",
    non_priority: "Non-priority",
    must_purchase: "MUST PURCHASE",
    mark_purchase_priority: "Mark as purchase priority",
    purchase_priority_help:
      "Do not finalize the reorder without reviewing this item.",
    priority_subtotal: "Priority subtotal",
    yes: "Yes",
    no: "No",

    quick_items: "Quick Items",
    no_quick_items: "No quick items available.",
    clear_product_search: "Clear product search",
    stock_not_tracked: "Stock not tracked",

    // PRODUCT TOOLS
    performance: "Performance",
    performance_coming_next:
      "Product performance details are coming next.",

    stock_transfer: "Stock Transfer",
    stock_transfer_recorded:
      "Stock transfer recorded.",

    // TRANSFER TICKETS
    stock_transfers: "Stock Transfers",
    incoming: "Incoming",
    sent: "Sent",
    new_transfer: "New Transfer",
    transfer_attention:
      "Transfer awaiting confirmation",
    transfer_status_created: "Created",
    transfer_status_dispatched:
      "Awaiting receipt",
    transfer_status_received: "Received",
    transfer_status_discrepancy:
      "Received with discrepancy",
    transfer_status_cancelled: "Cancelled",
    transfer_history_requires_connection:
      "Transfer history requires an internet connection.",
    transfer_details_requires_connection:
      "Transfer details require an internet connection.",
    transfer_tickets_load_failed:
      "Unable to load transfer tickets.",
    transfer_details_load_failed:
      "Unable to load transfer details.",
    no_incoming_transfers:
      "No incoming transfers.",
    no_sent_transfers:
      "No sent transfers.",
    destination_store: "Destination store",
    select_destination:
      "Select destination...",
    general_note: "General note",
    optional: "Optional",
    add_products: "Add products",
    search_local_products:
      "Search local products",
    transfer_product_already_added:
      "That product is already on the transfer.",
    transfer_product_no_stock:
      "This product has no stock available to transfer.",
    select_destination_store:
      "Select the destination store.",
    transfer_add_one_product:
      "Add at least one product.",
    transfer_quantity_invalid:
      "Check the transfer quantity for {product}. It must be a whole number between 1 and {stock}.",
    transfer_dispatched:
      "Transfer dispatched.",
    transfer_saved_pending:
      "Transfer saved. It will be dispatched when synchronization is available.",
    transfer_save_failed:
      "Unable to save the transfer.",
    transfer_items: "Transfer items",
    no_products_added:
      "No products added.",
    available: "Available",
    dispatch_transfer:
      "Dispatch Transfer",
    loading_transfers:
      "Loading transfers...",
    items: "items",
    units: "units",
    back: "Back",
    dispatched: "Dispatched",
    items_units: "Items / units",
    received: "Received",
    units_received: "Units received",
    transfer_note: "Transfer note",
    sent_product: "Sent product",
    destination_product:
      "Destination product",
    previous_match: "Previous match",
    search_to_change: "Search to change",
    awaiting_mapping: "Awaiting mapping",
    receiving_note: "Receiving note",
    confirming: "Confirming...",
    confirm_receipt: "Confirm Receipt",
    transfer_receipt_requires_connection:
      "Receiving confirmation requires an internet connection.",
    select_local_product_every_line:
      "Select a local product for every line.",
    transfer_unique_local_products:
      "Each line must use a different local product.",
    received_quantity_invalid:
      "Received quantities must be whole numbers between zero and the quantity sent.",
    transfer_received_discrepancy:
      "Transfer received with a quantity discrepancy.",
    transfer_received:
      "Transfer received.",
    transfer_receipt_failed:
      "Unable to confirm receipt.",

    // SALES / ANALYSIS
    sales_analysis: "Sales Analysis",
    revenue: "Revenue",
    profit: "Profit",
    tickets: "Tickets",
    avg_daily_revenue: "Avg Daily Revenue",
    avg_daily_profit: "Avg Daily Profit",
    avg_ticket: "Avg Ticket",
    top_revenue: "Top Revenue",
    top_profit: "Top Profit",
    top_volume: "Top Volume",
    no_data: "No data",
    offline_cached_report:
      "Offline — showing cached data saved",
    offline_cached_ticket:
      "Offline — showing ticket details saved",
    offline_report_unavailable:
      "This date range has not been saved on this device. Connect to the internet and load it once to make it available offline.",
    offline_ticket_unavailable:
      "This ticket's details have not been saved on this device. Connect to the internet and open it once to make it available offline.",
    offline_login_invalid:
      "The email or password is incorrect.",
    offline_login_expired:
      "This device's offline login has expired. Connect to the internet and sign in again.",
    offline_login_unavailable:
      "Offline login is not available for this account on this device. Connect to the internet and sign in once first.",
    offline_ledger_not_ready:
      "Local sales history has not finished downloading on this device. Connect to the internet once to synchronize it.",
    offline_local_ledger:
      "Offline — local sales history last synchronized",
    offline_preliminary_sales:
      "Preliminary totals include {count} unsynchronized sale(s). They will be confirmed after synchronization.",
    offline_pending_history:
      "Showing {count} unsynchronized sale(s) from this device.",

    // PARETO
    investment: "Investment",
    sales: "Sales",
    pareto_desc_1:
      "Pareto analysis helps you identify which products matter most.",
    pareto_desc_2:
      "A small number of products usually account for most of your results.",
    pareto_desc_3: "You can use this data in order to:",
    pareto_focus: "Focus on your most important products",
    pareto_reduce: "Reduce money tied up in slow items",
    pareto_improve: "Improve profitability decisions",

    // SEARCH / INPUT
    search_product: "Search product...",
    search_inventory: "Search inventory...",
    search_product_or_id: "Search product name or ID...",
    quantity: "Quantity",
    notes: "Notes",
    note: "Note",
    submit: "Submit",
    cancel: "Cancel",
    ok: "OK",
    close: "Close",
    confirm: "Confirm",
    apply: "Apply",
    loading: "Loading...",
    saving: "Saving...",
    refresh: "Refresh",
    review: "Review",
    details: "Details",
    actions: "Actions",

    // INVENTORY
    stock: "Stock",
    movement: "Movement",
    lowstock: "Low Stock",
    pareto: "Pareto",
    deadstock: "Dead Stock",
    services: "Services",
    value: "Value",
    qty: "Qty",
    inv: "Inv",
    no_issues: "No issues",
    stock_label: "Stock",
    min: "Min",
    never: "Never",

    // NAV
    pos: "POS",
    inventory: "Inventory",
    diagnostics: "Diagnostics",
    products: "Products",
    analysis: "Analysis",
    cash: "Cash",

    // SALES FLOW
    sales_history: "Sales History",
    history_ticket_list: "Ticket list",
    history_product_list: "Product list",
    history_quantity_sold: "Qty sold",
    history_total_profit: "Total profit",
    history_product_list_note: "Sales before returns (same as Ticket List).",
    history_product_list_unavailable: "Product-level history is not in the saved ticket summary. Connect to synchronize sales.",
    history_showing_range: "Showing applied dates:",
    history_incomplete: "Local history may be incomplete until sales synchronization finishes.",
    intake_history: "Intake History",
    sale: "Sale",
    intake: "Intake",
    finalize_sale: "Finalize Sale",
    finalize_intake: "Finalize Intake",
    change_calculator: "Change calculator",
    change_calculator_toggle: "Calculate change",
    change_calculator_help:
      "Ask for cash received and calculate the customer's change before finalizing paid sales.",
    sale_total: "Sale total",
    cash_received: "Cash received",
    change_due: "Change due",
    amount_still_due: "Amount still due",
    paid: "Paid",
    sale_ticket: "Sale Ticket",
    intake_ticket: "Intake Ticket",
    discount: "Discount",
    loss_on_sale: "Loss on this sale",
    sale_saved_pending:
      "Sale saved locally. It will synchronize automatically when the connection returns. Do not submit it again.",

    sale_save_failed:
      "The sale could not be saved. Please try again.",

    // HISTORY / TICKET DETAILS
    ticket: "Ticket",
    date: "Date",
    product: "Product",
    product_id: "Product ID",
    product_lines: "Product Lines",
    total_units: "Total Units",
    total_cost: "Total Cost",
    sale_price: "Sale Price",
    line_cost: "Line Cost",
    totals: "Totals",
    no_intakes: "No intake tickets found for this date range.",

    // PRODUCT MOVEMENT SUMMARY
    product_movement_summary: "Product Movement Summary",
    initial: "Initial",
    purchase: "Purchase",
    transfer_in: "Transfer In",
    transfer_out: "Transfer Out",
    adjustment_positive: "Adj +",
    adjustment_negative: "Adj -",
    stock_adjustment: "Stock Adjustment",
    counted_total: "Counted Total",
    counted_total_help:
      "Select a product and enter the total physically counted. VENDR calculates the adjustment.",
    calculated_adjustment: "Calculated adjustment",
    difference: "Difference",
    select: "Select",
    confirm_adjustment: "Confirm Adjustment",
    physical_count: "Physical count",
    damage_or_loss: "Damage or loss",
    found_stock: "Stock found",
    data_correction: "Data correction",
    invalid_counted_stock:
      "Enter a valid whole-number stock total of zero or greater.",
    stock_changed_recount:
      "Stock changed after the count began. The latest stock has been loaded; please count the product again.",
    stock_adjustment_completed:
      "Stock count recorded.",
    stock_adjustment_saved_pending:
      "Stock count saved locally and pending synchronization.",
    stock_adjustment_failed:
      "The stock count could not be recorded.",
    final: "Final",
    no_product_movement:
      "No product movement found for this date range.",

    // PRODUCT DIAGNOSTICS
    product_diagnostics: "Product Diagnostics",
    products_need_attention: "products need attention",
    total_issues: "total issues",
    showing_products_with_issues:
      "Showing {products} products with {issues} matching issues",
    no_diagnostic_issues: "No diagnostic issues match this view.",
    issue_fixed: "Issue Fixed!",

    all: "All",
    price_less_than_cost: "Price < Cost",
    cost_equals_zero: "Cost = 0",
    price_equals_zero: "Price = 0",
    negative_stock: "Negative Stock",

    price_below_cost: "Price below cost",
    cost_is_zero: "Cost is zero",
    price_is_zero: "Price is zero",
    stock_is_negative: "Stock is negative",

    review_cost_and_sale_price: "Review cost and sale price",
    enter_product_cost: "Enter product cost",
    enter_sale_price: "Enter sale price",
    verify_physical_stock: "Verify physical stock",
    review_product: "Review product",

    review_diagnostic_issue: "Review Diagnostic Issue",
    current_stock: "Current stock",
    options: "Options",
    correct_physical_stock: "Correct physical stock",
    apply_price_change: "Apply Price Change",
    apply_stock_adjustment: "Apply Stock Adjustment",
    price_still_below_cost:
      "Warning: the entered price is still below cost.",

    invalid_cost_price:
      "Cost and price must be valid numbers equal to or greater than zero.",
    invalid_correct_stock:
      "Correct stock must be a valid number equal to or greater than zero.",
    same_stock_value:
      "The corrected stock is the same as the current stock.",
    could_not_load_diagnostics:
      "Could not load product diagnostics.",
    could_not_apply_price_correction:
      "Could not apply the price correction.",
    could_not_apply_stock_correction:
      "Could not apply the stock correction.",
    no_issues_to_export:
      "There are no diagnostic issues to export.",

    // DIAGNOSTICS EXCEL EXPORT
    export_all_issues: "Export All Issues",
    vendr_product_diagnostics: "VENDR Product Diagnostics",
    store_id: "Store ID",
    exported: "Exported",
    products_requiring_attention: "Products Requiring Attention",
    issue: "Issue",
    recommended_action: "Recommended Action",
    reviewed: "Reviewed",

    // MASTER REVIEW
    diagnostic_issues: "Product Issues",
    master_review: "Master Review",
    master_review_subtitle:
      "Verify each active product's core information and supplier relationships.",
    review_range: "Review range",
    hide_reviewed: "Hide Reviewed",
    due_for_review: "Due for review",
    never_reviewed: "Never reviewed",
    reviewed_today: "Reviewed today",
    reviewed_days_ago: "Reviewed {days} days ago",
    master_review_search: "Search active products...",
    review_progress:
      "{reviewed} / {total} active products reviewed within {days} days",
    review_due_count: "{due} due for review",
    no_master_review_products: "No active products found.",
    no_products_due: "No products are due in this review range.",
    master_review_offline_read_only:
      "Offline: the cached review list is available read-only. Reconnect to edit, archive, or mark products reviewed.",
    master_review_load_failed: "Could not load Master Review.",
    master_review_save_failed: "Could not save this review.",
    master_review_partial_failure:
      "Some product changes may have saved, but the product was not marked reviewed. Check the fields and try again.",
    master_review_whole_numbers:
      "Stock and low-stock threshold must be whole numbers equal to or greater than zero.",
    untracked_stock_review_error:
      "Stock cannot be adjusted while stock tracking is disabled.",
    master_review_stock_note: "Physical count verified in Master Review.",
    save_mark_reviewed: "Save & Mark Reviewed",
    product_marked_reviewed: "Product marked reviewed.",
    archive_from_review: "Archive Product",
    confirm_archive_review:
      "Archive {product}? Historical transactions will be preserved.",
    product_archived_from_review: "Product archived.",
    review_archive_failed: "Could not archive this product.",

    // CASH PANEL
    cash_balance: "Cash Balance",
    strongbox_balance: "Strongbox Balance",
    deposit: "Deposit",
    withdraw: "Withdraw",
    adjust: "Adjust",
    deposit_to_strongbox: "Deposit into Strongbox",
    return_from_strongbox: "Return Cash to Register",
    return_to_register: "Return to Register",
    withdraw_from_strongbox: "Withdraw from Strongbox",
    adjust_strongbox: "Adjust Strongbox",
    strongbox_adjustment_direction:
      "Strongbox adjustment direction",
    strongbox_increase:
      "Increase strongbox balance",
    strongbox_decrease:
      "Decrease strongbox balance",
    strongbox_adjustment_no_profit_effect:
      "This corrects the strongbox balance and does not count as revenue or expense.",
    expense: "Expense",
    adjust_register: "Adjust Register",
    move_cash: "Move Cash",
    adjustment_direction:
      "Adjustment direction",
    movement_direction:
      "Movement direction",
    register_increase:
      "Increase register balance",
    register_decrease:
      "Decrease register balance",
    into_register: "Into register",
    out_of_register:
      "Out of register",
    cash_source: "Cash source",
    cash_destination:
      "Cash destination",
    strongbox: "Strongbox",
    bank: "Bank",
    other_location: "Other location",
    select_cash_location:
      "Select the other cash location.",
    amount_greater_than_zero:
      "Amount must be greater than zero.",
    adjustment_no_profit_effect:
      "This corrects the register balance and does not count as revenue or expense.",
    cash_transfer_no_profit_effect:
      "This moves existing cash and does not count as revenue or expense.",
    cash_movement_recorded:
      "Cash movement recorded.",
    cash_movement_saved_pending:
      "Cash movement saved. It will synchronize when a connection is available.",
    cash_movement_failed:
      "Unable to save the cash movement.",
    total_expense: "Total expense",
    total_revenue: "Total revenue",
    paid_from_register:
      "Paid from register",
    received_in_register:
      "Received in register",
    remaining_amount:
      "Remaining amount",
    paid_from: "Paid from",
    received_at: "Received at",
    invalid_register_amount:
      "The register amount must be between zero and the total amount.",
    select_external_source:
      "Select the source for the amount outside the register.",

    // RETURN MODAL
    return_refund: "Return / Refund",
    refund: "Refund",
    return: "Return",
    amount: "Amount",
    select_product: "Select product",
    enter_valid_amount: "Enter valid amount",
    failed: "Failed",
    linked_return: "Return linked to sale",
    unlinked_return: "Unlinked product return",
    find_sale_ticket: "Find sale ticket",
    continue_without_ticket: "Without ticket",
    refund_only: "Refund only",
    ticket_number: "Ticket number",
    date_range: "Date range",
    enter_ticket_number: "Enter a ticket number",
    ticket_search_failed: "Could not search sale tickets. Linked returns require a connection.",
    ticket_details_failed: "Could not load the sale ticket.",
    no_tickets_found: "No sale tickets found",
    search: "Search",
    select_return_quantity: "Select at least one quantity to return",
    return_quantity: "Quantity to return",
    purchased: "Purchased",
    already_returned: "Already returned",
    refund_total: "Refund total",
    cash_sale: "Cash sale",
    credit_sale: "On-credit sale",
    debt_reduced: "Debt reduced",
    cash_refund: "Cash refund",
    linked_return_failed: "The linked return could not be completed.",
    unlinked_return_note_required: "A note is required when continuing without a sale ticket.",

    // REVENUE / EXPENSE MODALS
    add_revenue: "Add Revenue",
    add_expense: "Add Expense",
    add_custom_category: "+ Add custom category",
    add_custom_expense_category:
      "Add custom expense category",
    add_custom_revenue_category:
      "Add custom revenue category",
    category_name: "Category name",
    counts_as_operating_expense:
      "Counts as operating expense",
    custom_category_name_required:
      "Category name is required.",
    custom_category_name_too_long:
      "Category name must be 80 characters or fewer.",
    custom_category_duplicate:
      "A custom category with this name already exists.",
    custom_category_requires_connection:
      "Creating a category requires a connection. Saved categories remain available offline.",
    custom_category_save_failed:
      "Unable to save the custom category.",
    select_category: "Select a category.",
    note_optional: "Note (optional)",
    failed_add_revenue: "Failed to add revenue",
    failed_add_expense: "Failed to add expense",
    movement_summary: "Movement Summary",
    no_movements: "No movements",

    // CATEGORY LABELS
    owner_contribution: "Owner Contribution",
    partner_investment: "Partner Investment",
    loan_received: "Loan Received",
    internal_transfer: "Internal Transfer",
    cash_adjustment: "Cash Adjustment",
    inventory_purchase: "Inventory Purchase",
    payroll: "Payroll",
    utilities: "Utilities",
    taxes: "Taxes",
    maintenance: "Maintenance",
    rent: "Rent",
    owner_draw: "Owner Draw",
    other: "Other",
    product_movement: "Product Movement",
    review_queue: "Review Queue",
    priority: "Priority",
    reason: "Reason",
    high: "High",
    medium: "Medium",
    low: "Low",
    weekly_brief: "Weekly Brief",
    ai_reporting_not_enabled: "AI reporting is not enabled for this store",
    ai_reporting_not_enabled_help: "Enable the store before generating its first weekly briefing.",
    ai_reporting_not_configured: "AI reporting is not configured",
    ai_reporting_not_configured_help: "Add the OpenAI API key to the backend environment before generating reports.",
    ai_report_load_failed: "Could not load weekly reports.",
    ai_report_generate_failed: "Could not generate the weekly report.",
    no_weekly_reports: "No weekly briefings yet",
    generate_weekly_report_help: "Generate an analysis of the most recently completed Monday–Sunday week.",
    generate_weekly_report: "Generate last week’s report",
    generating_report: "Generating report…",
    report_period: "Report period",
    select_weekly_report: "Select weekly report",
    sales_performance: "Sales performance",
    profitability: "Profitability",
    cash_activity: "Cash activity",
    expense_activity: "Recorded expenses",
    inventory_activity: "Inventory activity",
    positive_signals: "Positive signals",
    no_positive_signals: "No positive signals were identified.",
    concerns: "Concerns",
    no_concerns: "No concerns were identified.",
    recommended_actions: "Recommended actions",
    data_limitations: "Data limitations",
    ai_report_disclaimer: "AI interpretation based only on VENDR-calculated store data. Review recommendations before acting.",
    alerts: "Alerts",
    growth: "Growth",
    stability: "Stability",
    shrinking: "Shrinking",
    growing: "Growing",
    stable: "Stable",
    review_panel: "Review Panel",
    open_panel: "Open Panel",
    services_only: "Services Only",
    inventory_only: "Inventory Only",
    mixed_business: "Mixed Business",
    insufficient_history: "Insufficient History",
    monthly_trend: "Monthly Trend",
    quarterly_trend: "Quarterly Trend",
    annual_trend: "Annual Trend",
    negative_stock_alert: "Negative Stock",
    low_stock_alert: "Low Stock",
    priority_low_stock_alert: "Priority low-stock item",
    priority_low_stock_explanation: "Priority items are low in stock and rank among the fastest-selling 20% of products over the last 30 days.",
    priority_reorder: "Priority reorder",
    units_sold_last_30_days: "Net units sold (30 days)",
    zero_cost_alert: "Zero Cost",
    zero_price_alert: "Zero Price",
    high_adjustment_activity: "High Stock Adjustment Activity",

    // CLIENTS
    clients: "Clients",
    client: "Client",
    new_client: "New Client",
    edit_client: "Edit Client",
    client_name: "Client Name",
    contact: "Contact",
    contact_name: "Contact Name",
    phone: "Phone",
    whatsapp: "WhatsApp",
    address: "Address",
    tax_id: "Tax / Identification Number",
    credit_limit: "Credit Limit",
    balance: "Balance",
    status: "Status",
    inactive: "Inactive",
    show_inactive: "Show inactive",
    search_clients: "Search clients...",
    no_clients: "No clients have been created.",
    no_clients_found: "No matching clients found.",
    deactivate: "Deactivate",
    reactivate: "Reactivate",
    confirm_deactivate_client:
      "Deactivate this client? Their history will remain available.",
    confirm_reactivate_client: "Reactivate this client?",
    overdue_balance: "This client has an overdue balance.",
    client_name_required: "Client name is required.",
    invalid_credit_limit:
      "Credit limit must be zero or greater.",
    client_load_failed: "Unable to load clients.",
    client_save_failed: "Unable to save client.",
    client_status_failed: "Unable to change client status.",
    select_client: "Select client...",
    walk_in_no_client: "Walk-in / No client",
    fiado: "On Credit",
    due_date: "Due Date",
    fiado_client_required:
      "Select a client before recording a fiado sale.",
    confirm_enable_fiado:
      "Record this sale as On Credit for {client}?",
    confirm_disable_fiado:
      "Remove On Credit status from this sale?",
    credit_limit_warning:
      "{client} currently owes ${balance}. This Credit would bring the balance to ${projected}, exceeding the ${limit} credit limit. Continue anyway?",
    account: "Account",
    outstanding_balance: "Outstanding Balance",
    loading_credit_tickets: "Loading credit tickets...",
    no_credit_tickets: "This client has no credit tickets.",
    original_amount: "Original",
    amount_paid: "Paid",
    remaining_balance: "Balance",
    unpaid: "Unpaid",
    partial: "Partial",
    overdue: "Overdue",
    record_payment: "Record Payment",
    payment_amount: "Payment Amount",
    full_balance: "Full Balance",
    confirm_payment: "Confirm Payment",
    invalid_payment_amount:
      "Enter a payment amount greater than zero.",
    payment_exceeds_balance:
      "Payment cannot exceed the remaining balance.",
    credit_tickets_load_failed:
      "Unable to load credit tickets.",
    credit_payment_failed: "Unable to record payment.",
        // PRODUCT PERFORMANCE
    product_performance: "Product Performance",
    product_performance_load_failed:
      "Unable to load product performance.",
    loading_product_performance:
      "Loading product performance...",

    created: "Created",
    current_cost: "Current Cost",
    current_price: "Current Price",

    start_date: "Start Date",
    end_date: "End Date",
    invalid_date_range:
      "Start date cannot be after end date.",

    net_revenue: "Net Revenue",
    net_profit: "Net Profit",
    net_units: "Net Units",
    net_margin: "Net Margin",

    gross_sales: "Gross Sales",
    gross_units_sold: "Gross Units Sold",
    sale_tickets: "Sale Tickets",
    average_selling_price:
      "Average Selling Price",
    cost_of_goods: "Cost of Goods",
    margin: "Margin",

    product_returns: "Product Returns",
    units_returned: "Units Returned",
    returned_revenue: "Returned Revenue",
    restored_cost: "Restored Cost",
    returned_profit: "Returned Profit",
    return_tickets: "Return Tickets",

    sales_velocity: "Sales Velocity",
    units_per_day: "Units / Day",
    units_per_week: "Units / Week",
    period_days: "Days in Period",

    price_changes: "Price Changes",
    price_history: "Price History",
    no_price_changes_period:
      "No recorded price changes in this period.",
    lowest_price: "Lowest",
    highest_price: "Highest",
    price_range: "Range",

    generic_refunds_excluded_note:
      "Cash-only refunds are excluded because they are not linked to individual products.",

    // SUPPLIERS
    suppliers: "Suppliers",
    supplier: "Supplier",
    supplier_list: "Supplier List",
    new_supplier: "New Supplier",
    supplier_name: "Supplier Name",
    search_suppliers: "Search suppliers...",
    no_suppliers: "No suppliers have been created.",
    no_suppliers_found: "No matching suppliers found.",
    supplier_name_required: "Supplier name is required.",
    supplier_created: "Supplier created successfully.",
    supplier_load_failed: "Unable to load suppliers.",
    supplier_create_failed: "Unable to create supplier.",

    // PRODUCT SUPPLIERS
    product_suppliers: "Product Suppliers",
    search_products: "Search products...",
    loading_products: "Loading products...",
    unable_load_products: "Unable to load products.",
    unable_load_suppliers: "Unable to load suppliers.",
    unable_load_assigned_suppliers:
      "Unable to load assigned suppliers.",
    select_supplier_before_saving:
      "Select a supplier before saving.",
    unable_assign_supplier: "Unable to assign supplier.",
    confirm_remove_supplier_product:
      "Remove {supplier} from {product}?",
    unable_remove_supplier: "Unable to remove supplier.",
    confirm_remove_preferred:
      "Remove preferred supplier status from {supplier}? This product will have no preferred supplier.",
    confirm_change_preferred:
      "Make {supplier} the preferred supplier instead of {current_supplier}?",
    confirm_make_preferred:
      "Make {supplier} the preferred supplier?",
    unable_update_preferred:
      "Unable to update preferred supplier.",
    preferred_supplier: "Preferred Supplier",
    last_cost: "Last Cost",
    supply_cycle: "Supply Cycle",
    no_products_found: "No products found.",
    manage_suppliers_for: "Manage suppliers for {product}",
    close_supplier_assignment: "Close supplier assignment",
    loading_assigned_suppliers: "Loading assigned suppliers...",
    assigned_suppliers: "Assigned Suppliers",
    no_suppliers_assigned:
      "No suppliers are assigned to this product.",
    preferred: "Preferred",
    supplier_sku: "Supplier SKU",
    lead_time: "Lead Time",
    remove_preferred_status: "Remove preferred supplier status",
    make_preferred_supplier: "Make preferred supplier",
    preferred_supplier_aria:
      "{supplier} is preferred. Click to remove preferred status.",
    make_preferred_supplier_aria:
      "Make {supplier} the preferred supplier.",
    days: "days",
    removing: "Removing...",
    remove: "Remove",
    assign_supplier: "Assign Supplier",
    no_active_suppliers: "No active suppliers are available.",
    all_suppliers_assigned:
      "All active suppliers are already assigned to this product.",
    select_supplier: "Select supplier...",
    lead_time_days: "Lead Time (days)",
    clear: "Clear",
  },

  es: {
    integrity_settings: "Control de inventario",
    integrity_settings_help: "Estas opciones aplican a todos los dispositivos de esta tienda. Los cambios requieren conexión a internet.",
    integrity_block_negative_stock: "Bloquear ventas con existencia negativa",
    integrity_block_negative_stock_help: "Exige verificar existencias antes de una venta que deje un producto controlado por debajo de cero, incluidos los componentes de combos.",
    integrity_verify_intakes: "Verificar existencias en entradas",
    integrity_verify_intakes_help: "Confirma el total físico después de recibir mercadería. Las diferencias se registran como ajustes independientes.",
    integrity_refresh_settings: "Actualizar configuración",
    integrity_settings_online: "Conéctese a internet para consultar o cambiar la configuración de inventario.",
    integrity_retry_ticket: "Configuración cargada. Vuelva a finalizar el ticket.",
    integrity_last_verified: "Stock revisado",
    integrity_never_verified: "Stock sin revisión",
    integrity_insufficient: "Existencia insuficiente",
    integrity_verify_intake: "Verificar existencias recibidas",
    integrity_sale_help: "Verifique la existencia física antes de la venta o cancele para corregir la cantidad del ticket.",
    integrity_intake_help: "Confirme el total físico después de recibir la mercadería. Las cantidades de compra no cambiarán.",
    integrity_expected: "Total esperado",
    integrity_count_before: "Existencia física antes de venta",
    integrity_count_after: "Existencia física después de entrada",
    integrity_matches: "Coincide",
    integrity_not_enough: "La existencia física no cubre la venta.",
    integrity_confirm_continue: "Confirmar y continuar",
    integrity_conflict: "Las existencias o la configuración cambiaron. Revise las cantidades actualizadas antes de continuar.",
    integrity_sync_review: "La sincronización de inventario requiere revisión. Abra el indicador de sincronización antes de registrar más movimientos de stock.",
    integrity_resolve_queued: "Revisar transacción pendiente",
    integrity_queued_warning: "Esta transacción ya se registró sin conexión. Reconstruya el conteo al momento de esa transacción, tomando en cuenta los movimientos posteriores. No ingrese el conteo físico de hoy salvo que sea el mismo. Cancelar mantiene la transacción en cola.",
    integrity_catalog_missing: "El catálogo de existencias está incompleto. Actualice los productos antes de finalizar.",
    integrity_ticket_already_queued: "Este ticket ya está guardado para sincronización. No lo registre de nuevo.",
    // AUTH
    login: "Iniciar sesión",
    email: "Correo",
    password: "Contraseña",
    create_account: "Crear cuenta",
    store_name: "Nombre del negocio",
    sign_up: "Registrarse",
    back_to_login: "Volver",
    please_fill_all_fields:
      "Complete todos los campos.",
    signup_failed:
      "No se pudo crear la cuenta.",
    signup_error:
      "No se pudo establecer conexión. Inténtelo nuevamente.",
    owner_name: "Tu nombre",
    business_type: "Tipo de negocio",
    business_hardware_store: "Ferretería",
    business_retail_store: "Tienda minorista",
    business_restaurant: "Restaurante",
    business_distributor: "Distribuidor / mayorista",
    start_free_trial: "Iniciar prueba gratis",
    trial_signup_description: "Crea tu tienda y prueba VENDR gratis por 14 días. No requiere tarjeta.",
    complete_security_check: "Completa la verificación de seguridad para continuar.",
    trial_not_available: "Las pruebas de autoservicio no están disponibles en este momento.",
    start_trial_days: "Iniciar prueba gratis de {days} días",
    trial_check_email: "Revisa tu correo",
    trial_email_sent: "Enviamos un enlace de verificación a {email}. Tu tienda se creará después de verificarlo.",
    trial_link_expires: "El enlace de verificación vence en 30 minutos.",
    trial_verifying: "Creando tu prueba...",
    trial_verifying_description: "Tu correo está verificado. VENDR está preparando tu tienda.",
    trial_verification_failed_title: "No pudimos iniciar la prueba",
    trial_verification_failed: "Este enlace de verificación no es válido o venció. Solicita uno nuevo.",
    trial_banner_days: "Prueba gratis: quedan {days} día(s)",
    trial_banner_read_only: "Tu prueba gratis terminó. Tus datos están seguros y disponibles para consulta, pero los cambios están deshabilitados.",
    trial_landing_eyebrow: "ADMINISTRA TU TIENDA CON MENOS INCERTIDUMBRE",
    trial_landing_heading: "Tu tienda, organizada desde el primer día.",
    trial_landing_subheading: "Ventas, inventario, compras, control de caja e informes claros en un solo espacio práctico para el comercio diario.",
    trial_landing_no_card: "14 días gratis · No requiere tarjeta",
    trial_landing_included: "Todo lo necesario para probar VENDR",
    trial_landing_feature_sales: "Punto de venta rápido con búsqueda de productos e historial auditable.",
    trial_landing_feature_inventory: "Inventario actualizado, alertas de existencias, reposición, ingresos y ajustes.",
    trial_landing_feature_reports: "Rendimiento, rentabilidad e informes semanales basados en tus propios datos.",
    trial_landing_feature_offline: "Protección sin conexión que guarda en cola las operaciones compatibles cuando falla internet.",
    trial_landing_existing_data: "¿Ya usas VENDR? Inicia sesión normalmente. Las tiendas existentes no se ven afectadas por las pruebas.",
    trial_onboarding_eyebrow: "BIENVENIDO A VENDR",
    trial_onboarding_title: "Configura tu primer flujo real",
    trial_onboarding_description: "Comienza con un producto y una venta. Luego podrás explorar todo lo demás cuando el ciclo básico esté claro.",
    trial_onboarding_products: "Crear o importar los primeros productos",
    trial_onboarding_cash: "Establecer el monto inicial de caja",
    trial_onboarding_sale: "Probar una venta en POS",
    trial_onboarding_products_instruction: "Abra Crear, ingrese un producto real y guárdelo. También puede importar una lista de productos.",
    trial_onboarding_cash_instruction: "Seleccione Ajustar caja, elija Aumentar e ingrese el efectivo que se encuentra actualmente en la caja.",
    trial_onboarding_sale_instruction: "Cree un ticket, agregue un producto, revise la cantidad y el precio, y confirme la venta.",
    trial_onboarding_progress: "Configuración: {done} de {total} completados",
    trial_onboarding_continue: "Continuar configuración",
    trial_onboarding_complete: "Su primer flujo está listo",
    trial_onboarding_complete_short: "Configuración completa",
    trial_onboarding_complete_description: "Ha completado el ciclo básico de VENDR. Puede revisar cualquier paso o explorar el resto del sistema.",
    trial_onboarding_later: "Explorar por mi cuenta",
    trial_admin_eyebrow: "ADMINISTRACIÓN DE LA PLATAFORMA",
    trial_admin_title: "Pruebas de autoservicio",
    trial_admin_back: "Volver a VENDR",
    trial_admin_store: "Tienda",
    trial_admin_contact: "Contacto",
    trial_admin_started: "Inicio",
    trial_admin_expires: "Vencimiento",
    trial_admin_status: "Estado",
    trial_admin_active: "Prueba activa",
    trial_admin_expired: "Vencida / solo lectura",
    trial_admin_paid: "Convertida",
    trial_admin_convert: "Marcar como pagada",
    trial_admin_convert_confirm: "¿Convertir {store} en una cuenta pagada? Esto restaura inmediatamente el acceso de escritura.",
    trial_admin_load_failed: "No se pudieron cargar las tiendas de prueba.",
    trial_admin_convert_failed: "No se pudo convertir esta prueba.",
    trial_admin_extend_30_days: "Extender a 30 días",
    trial_admin_extend_confirm: "¿Extender la prueba de {store} a 30 días totales desde su fecha de inicio original?",
    trial_admin_extend_failed: "No se pudo extender esta prueba.",
    trial_admin_empty: "Todavía no se han creado pruebas de autoservicio.",
    subscription_admin_title: "Suscripciones",
    subscription_admin_intro: "Controle pruebas, pagos, períodos de renovación y cuentas que requieren atención.",
    subscription_summary_trials: "Pruebas activas",
    subscription_summary_active: "Suscripciones activas",
    subscription_summary_attention: "Requieren atención",
    subscription_filter_attention: "Requieren atención",
    subscription_paid_through: "Pagado hasta",
    subscription_grace_until: "Gracia hasta",
    subscription_last_payment: "Último pago",
    subscription_record_payment: "Registrar pago",
    subscription_history: "Historial de pagos",
    subscription_no_payments: "No se han registrado pagos de suscripción.",
    subscription_payment_failed: "No se pudo registrar el pago.",
    subscription_history_failed: "No se pudo cargar el historial de pagos.",
    subscription_cancel: "Cancelar renovación",
    subscription_cancel_confirm: "¿Cancelar la renovación de {store}? El acceso continúa durante el período pagado, pero no se otorgará período de gracia.",
    subscription_cancel_failed: "No se pudo cancelar la suscripción.",
    subscription_resume: "Reanudar renovación",
    subscription_resume_failed: "No se pudo reanudar la suscripción.",
    subscription_amount: "Monto pagado (USD)",
    subscription_months: "Meses otorgados",
    subscription_months_short: "mes(es)",
    subscription_payment_date: "Fecha de pago",
    subscription_payment_method: "Forma de pago",
    subscription_reference: "Referencia",
    subscription_period: "Período de acceso",
    subscription_method_cash: "Efectivo",
    subscription_method_bank_transfer: "Transferencia bancaria",
    subscription_method_wompi: "Wompi",
    subscription_method_other: "Otro",
    subscription_status_trial_active: "Prueba activa",
    subscription_status_trial_expired: "Prueba vencida",
    subscription_status_paid_unmanaged: "Convertida · sin seguimiento",
    subscription_status_active: "Activa",
    subscription_status_due_soon: "Próxima a vencer",
    subscription_status_grace: "Período de gracia",
    subscription_status_past_due: "Vencida · solo lectura",
    subscription_status_canceled_active: "Cancelada · activa durante el período",
    subscription_status_canceled: "Cancelada · solo lectura",
    subscription_status_inactive: "Inactiva",
    subscription_banner_due_soon: "La renovación de la suscripción vence el {date}.",
    subscription_banner_grace: "El pago está vencido. El acceso continuará hasta el {date}.",
    subscription_banner_read_only: "La suscripción no está activa. Sus datos están seguros y disponibles para consulta, pero los cambios están deshabilitados. Contacte a VENDR para renovar.",
    subscription_banner_canceled: "La suscripción finalizará el {date}. Sus datos seguirán disponibles para consulta.",
    help: "Ayuda",
    context_help: "Ayuda contextual",
    context_help_enable: "Mostrar ayuda contextual",
    context_help_disable: "Ocultar ayuda contextual",
    context_help_open: "Abrir explicación",
    on: "Activada",
    off: "Desactivada",
    example: "Ejemplo",
    help_eyebrow: "SOPORTE DE VENDR",
    help_center: "Centro de ayuda",
    help_intro: "Busque una tarea, abra sus instrucciones y vaya directamente al flujo relacionado.",
    help_search_placeholder: "Buscar preguntas o tareas...",
    help_take_me_there: "Ir a esta función",
    help_watch_tutorial: "Ver tutorial",
    help_no_results: "No hay temas de ayuda que coincidan con la búsqueda.",
    logout: "Cerrar sesión",
    store: "Tienda",
    change: "Cambiar",
    subtotal: "Subtotal",
    total: "Total",
    ticket_name_prompt: "Nombre para este ticket:",
    print_receipt: "Imprimir recibo",
    receipt_preview: "Vista previa del recibo",
    receipt_reference: "Referencia",
    pending_synchronization: "Sincronización pendiente",
    receipt_thank_you: "Gracias por su compra.",
    receipt_come_again: "Esperamos atenderle nuevamente.",
    unassigned_supplier: "Proveedor sin asignar",

    // RESPUESTAS DE EVENTOS DE INVENTARIO
    intake_completed: "Ingreso completado.",
    intake_saved_pending:
      "Ingreso guardado localmente. Se sincronizará automáticamente cuando vuelva la conexión.",
    intake_failed:
      "No se pudo guardar el ingreso. Inténtelo nuevamente.",
    return_completed: "Devolución completada.",
    refund_completed: "Reembolso completado.",
    return_saved_pending:
      "Devolución o reembolso guardado localmente. Se sincronizará automáticamente cuando vuelva la conexión.",
    return_save_failed:
      "No se pudo guardar la devolución o el reembolso. Inténtelo nuevamente.",
    enter_valid_quantity: "Ingrese una cantidad válida.",
    log_loss: "Registrar pérdida",
    loss_recorded: "Pérdida registrada.",

    // ACCIONES DE PRODUCTOS Y DIAGNÓSTICO
    edit_product: "Editar producto",
    archive_product: "Archivar o restaurar producto",
    lst_requires_review:
      "El mínimo de existencias requiere revisión.",
    review_reorder_threshold:
      "Revisar el mínimo de reposición.",
    current_lst: "Mínimo actual",
    confirmed_lst: "Mínimo confirmado",
    confirm_lst: "Confirmar mínimo",
    invalid_lst:
      "Ingrese un mínimo de existencias válido, igual o mayor que cero.",
    could_not_apply_lst_review:
      "No se pudo guardar la revisión del mínimo de existencias.",
        // AGENDA
    agenda: "Agenda",
    today: "Hoy",
    this_week: "Esta semana",
    custom_range: "Rango personalizado",
    // REPORTES DE ORGANIZACIÓN
organization: "Organización",
organization_reports: "Reportes de organización",
organization_sales_report:
  "Reporte consolidado de ventas",
    // Spanish
unit_cost: "Costo unitario",
sales_price_per_unit:
  "Precio de venta unitario",
line_total: "Total",

organization_unlock_description:
  "Ingrese las credenciales secundarias de la organización para consultar reportes consolidados confidenciales.",

username: "Usuario",
unlock_organization: "Desbloquear organización",
unlocking: "Desbloqueando...",
lock_organization: "Bloquear organización",
all_stores: "Todas las tiendas",

select_at_least_one_store:
  "Seleccione al menos una tienda.",

revenue_share:
  "Participación en ventas",

profit_share:
  "Participación en ganancias",

organization_credentials_required:
  "Ingrese el usuario y la contraseña de la organización.",

organization_login_failed:
  "No se pudieron desbloquear los reportes de la organización.",

organization_session_expired:
  "El acceso a la organización venció. Ingrese nuevamente las credenciales secundarias.",

organization_report_load_failed:
  "No se pudo cargar el reporte de la organización.",

    agenda_occurrences: "Elementos de agenda",
    new_agenda_item: "Nuevo elemento",
    edit_agenda_item: "Editar elemento",
    no_agenda_items:
      "No se encontraron elementos de agenda para este período.",

    title: "Título",
    scheduled_date: "Fecha programada",
    scheduled_time: "Hora programada",
    any_time: "Cualquier hora",

    recurrence: "Repetición",
    one_time: "Una sola vez",
    daily: "Diariamente",
    weekly: "Semanalmente",
    monthly: "Mensualmente",
    weekdays: "Días de la semana",
    day_of_month: "Día del mes",

    monday_short: "Lun",
    tuesday_short: "Mar",
    wednesday_short: "Mié",
    thursday_short: "Jue",
    friday_short: "Vie",
    saturday_short: "Sáb",
    sunday_short: "Dom",

        reorder_list: "Lista de reposición",
    master_list: "Lista general",
    by_supplier: "Por proveedor",
    unassigned: "Sin asignar",
    add_product: "Agregar producto",
    add: "Agregar",
    update_reorder: "Actualizar reposición",
    add_to_reorder: "Agregar a reposición",
    clear_all: "Vaciar todo",
    clear_supplier_list: "Vaciar lista del proveedor",
    clear_unassigned: "Vaciar sin asignar",
    save_to_reorder_list: "Guardar en lista de reposición",
    remove_replenished_from_reorder:
      "¿Quitar productos reabastecidos?",
    reorder_cleanup_help:
      "Estos productos están en la lista de reposición. Elija cuáles desea quitar ahora.",
    select_all: "Seleccionar todo",
    remove_selected: "Quitar seleccionados",
    keep_all: "Conservar todos",
    replenished_quantity: "Reabastecido",
    still_low: "AÚN BAJO",
    reorder_cleanup_check_failed:
      "El inventario se actualizó, pero VENDR no pudo revisar la lista de reposición.",
    reorder_cleanup_remove_failed:
      "No se pudieron quitar algunos productos. Las selecciones pendientes aparecen abajo.",
    reorder_reminder_title:
      "Recordatorio de reposición",
    reorder_reminder_lst:
      "Este evento llevó el producto a su mínimo de existencias o por debajo. Agréguelo a la lista de reposición o actualice su registro existente.",
    reorder_reminder_zero:
      "Este evento llevó el producto a existencia 0 o menos. Agréguelo a la lista de reposición o actualice su registro existente.",
    negative_stock_sale_alert:
      "La venta produjo existencias negativas",
    negative_stock_sale_help:
      "Uno o más productos vendidos ahora tienen existencias negativas registradas. Cierre este recordatorio o revise los conteos físicos ahora.",
    negative_stock_review_title:
      "Revisar existencias negativas",
    negative_stock_review_help:
      "Ingrese un conteo físico confirmado para cada producto revisado. Deje una fila vacía para omitirla. Cada fila completada se guarda como un ajuste auditable independiente.",
    negative_stock_enter_count:
      "Ingrese al menos un conteo confirmado.",
    negative_stock_some_not_queued:
      "Algunos ajustes no se pudieron encolar o requieren otro conteo. Revise las filas restantes abajo.",
    queue_adjustments: "Encolar ajustes",

    open: "Pendientes",
    completed: "Completados",
    complete: "Completar",
    reopen: "Reabrir",
    delete: "Eliminar",

    agenda_title_required:
      "El título del elemento es obligatorio.",
    agenda_weekday_required:
      "Seleccione al menos un día de la semana.",
    agenda_month_day_required:
      "Ingrese un día del mes válido.",
    agenda_load_failed:
      "No se pudo cargar la agenda.",
    agenda_save_failed:
      "No se pudo guardar el elemento de agenda.",
    agenda_completion_failed:
      "No se pudo actualizar el elemento de agenda.",
    agenda_delete_failed:
      "No se pudo eliminar el elemento de agenda.",

    // PRODUCT MANAGEMENT
    product_management: "Gestión de productos",
    combos: "Combos",
    combo_editor: "Editor de combos",
    combo_editor_help: "Cree un artículo de venta independiente que no controla existencias y agregue los productos o servicios incluidos. Cada componente conserva su propio manejo de existencias.",
    create_combo: "Crear combo",
    edit_combo: "Editar combo",
    new_combo: "Nuevo combo",
    combo_name: "Nombre del combo",
    combo_name_placeholder: "Ejemplo: Paquete de cambio de cadena",
    selling_price: "Precio de venta",
    included_components: "Componentes incluidos",
    combo_components_help: "Agregue artículos fijos y grupos de opciones. Todos los campos de productos permiten búsqueda.",
    included_item: "Artículo incluido",
    combo_product: "Producto del combo",
    fixed_component: "Componente fijo",
    choice_group: "Grupo de opciones",
    choice_group_name: "Nombre del grupo",
    choice_group_placeholder: "Ejemplo: Elija una bebida",
    quantity_per_combo: "Cantidad por combo",
    search_component: "Buscar producto o servicio...",
    search_choice_option: "Buscar una opción permitida...",
    add_searchable_option: "Agregar otra opción",
    calculated_cost: "Costo calculado de componentes",
    profit_per_combo: "Ganancia por combo",
    combo_margin_all_loss: "Este precio de venta causa pérdida con todas las selecciones posibles.",
    combo_margin_some_loss: "Algunas selecciones de componentes causarán pérdida con este precio.",
    combo_margin_zero_profit: "Al menos una selección no produce ganancia.",
    combo_name_required: "Ingrese el nombre del combo.",
    combo_price_required: "Ingrese un precio de venta válido.",
    combo_components_required: "Agregue al menos un componente completo. Los grupos necesitan nombre y por lo menos dos opciones.",
    combo_loss_confirm: "Este combo podría venderse con pérdida o sin ganancia. ¿Desea guardarlo de todos modos?",
    does_not_track_stock: "No controla existencias",
    service: "Servicio",
    select_component: "Seleccione un componente",
    add_option: "Agregar opción",
    save_combo: "Guardar combo",
    existing_combos: "Combos existentes",
    no_combos: "No hay combos configurados.",
    components_groups: "componentes/grupos",
    configure_combo: "Configurar combo",
    edit_combo_configuration: "Editar configuración del combo",
    choose_option: "Elija una opción",
    add_to_ticket: "Agregar al ticket",
    save_changes: "Guardar cambios",
    combo_sale_only: "Los combos solo se pueden agregar a tickets de venta.",
    combo_load_failed: "No se pudieron cargar los combos.",
    combo_definition_unavailable: "La definición de este combo aún no está disponible. Conéctese y actualice antes de venderlo.",
    combo_save_failed: "No se pudo guardar el combo.",
    archive_combo_confirm: "¿Archivar {combo}? Saldrá del catálogo activo, pero su historial de ventas permanecerá disponible.",
    combo_archive_failed: "No se pudo archivar el combo.",
    label: "Etiqueta",
    select_tool: "Seleccione una herramienta",
    create: "Crear",
    price: "Precio",
    edit: "Editar",
    loss: "Pérdida",
    adjustment: "Ajuste",
    transfer: "Transferencia",
    archive: "Archivar",
    restore: "Restaurar",
    import: "Importar",
    name: "Nombre",
    product_name: "Nombre del producto",
    product_name_required: "Nombre requerido",
    product_created: "Producto creado",
    price_change: "Cambio de precio",
    updated: "Actualizado",
    save: "Guardar",

        // MAESTRO DE PRODUCTOS / UBICACIÓN EN POS
    location: "Ubicación",
    low_stock_short: "Mínimo",
    location_code_placeholder: "Ejemplo: E3R2I",
    active: "Activo",
    archived: "Archivado",
    active_products: "Productos activos",
    archived_products: "Productos archivados",
    low_stock_products_count: "Productos en existencias bajas",
    stock_zero: "Existencia 0",
    no_zero_stock_products: "No hay productos con existencia cero.",
    adjust_stock: "Ajustar inventario",
    change_low_stock: "Cambiar mínimo",
    low_stock_threshold: "Mínimo de existencias",
    low_stock_threshold_help:
      "VENDR marcará este producto cuando la existencia llegue a este número.",
    invalid_low_stock_threshold:
      "Ingrese un número entero igual o mayor que cero.",
    same_low_stock_threshold:
      "El mínimo de existencias no ha cambiado.",
    low_stock_threshold_updated:
      "Mínimo de existencias actualizado.",
    low_stock_threshold_update_failed:
      "No se pudo actualizar el mínimo de existencias.",
    purchase_priority: "Prioridad",
    non_priority: "No prioritarios",
    must_purchase: "COMPRA PRIORITARIA",
    mark_purchase_priority: "Marcar como prioridad de compra",
    purchase_priority_help:
      "No finalice la reposición sin revisar este producto.",
    priority_subtotal: "Subtotal prioritario",
    yes: "Sí",
    no: "No",

    quick_items: "Productos frecuentes",
    no_quick_items:
      "No hay productos frecuentes disponibles.",
    clear_product_search:
      "Limpiar búsqueda de productos",
    stock_not_tracked:
      "Inventario no controlado",

    // HERRAMIENTAS DE PRODUCTOS
    performance: "Rendimiento",
    performance_coming_next:
      "Los detalles de rendimiento del producto se agregarán a continuación.",

    stock_transfer:
      "Transferencia de inventario",
    stock_transfer_recorded:
      "Transferencia de inventario registrada.",

    // TICKETS DE TRANSFERENCIA
    stock_transfers:
      "Transferencias de inventario",
    incoming: "Entrantes",
    sent: "Enviadas",
    new_transfer: "Nueva transferencia",
    transfer_attention:
      "Transferencia pendiente de confirmación",
    transfer_status_created: "Creada",
    transfer_status_dispatched:
      "Pendiente de recepción",
    transfer_status_received: "Recibida",
    transfer_status_discrepancy:
      "Recibida con diferencia",
    transfer_status_cancelled: "Cancelada",
    transfer_history_requires_connection:
      "El historial de transferencias requiere conexión a internet.",
    transfer_details_requires_connection:
      "Los detalles de la transferencia requieren conexión a internet.",
    transfer_tickets_load_failed:
      "No se pudieron cargar las transferencias.",
    transfer_details_load_failed:
      "No se pudieron cargar los detalles de la transferencia.",
    no_incoming_transfers:
      "No hay transferencias entrantes.",
    no_sent_transfers:
      "No hay transferencias enviadas.",
    destination_store: "Tienda de destino",
    select_destination:
      "Seleccionar destino...",
    general_note: "Nota general",
    optional: "Opcional",
    add_products: "Agregar productos",
    search_local_products:
      "Buscar productos locales",
    transfer_product_already_added:
      "Ese producto ya está en la transferencia.",
    transfer_product_no_stock:
      "Este producto no tiene existencias disponibles para transferir.",
    select_destination_store:
      "Seleccione la tienda de destino.",
    transfer_add_one_product:
      "Agregue al menos un producto.",
    transfer_quantity_invalid:
      "Revise la cantidad de {product}. Debe ser un número entero entre 1 y {stock}.",
    transfer_dispatched:
      "Transferencia enviada.",
    transfer_saved_pending:
      "Transferencia guardada. Se enviará cuando la sincronización esté disponible.",
    transfer_save_failed:
      "No se pudo guardar la transferencia.",
    transfer_items:
      "Productos a transferir",
    no_products_added:
      "No se han agregado productos.",
    available: "Disponible",
    dispatch_transfer:
      "Enviar transferencia",
    loading_transfers:
      "Cargando transferencias...",
    items: "productos",
    units: "unidades",
    back: "Volver",
    dispatched: "Enviada",
    items_units: "Productos / unidades",
    received: "Recibida",
    units_received: "Unidades recibidas",
    transfer_note:
      "Nota de transferencia",
    sent_product: "Producto enviado",
    destination_product:
      "Producto de destino",
    previous_match:
      "Coincidencia anterior",
    search_to_change:
      "Buscar para cambiar",
    awaiting_mapping:
      "Pendiente de asignación",
    receiving_note: "Nota de recepción",
    confirming: "Confirmando...",
    confirm_receipt:
      "Confirmar recepción",
    transfer_receipt_requires_connection:
      "La confirmación de recepción requiere conexión a internet.",
    select_local_product_every_line:
      "Seleccione un producto local para cada línea.",
    transfer_unique_local_products:
      "Cada línea debe usar un producto local diferente.",
    received_quantity_invalid:
      "Las cantidades recibidas deben ser números enteros entre cero y la cantidad enviada.",
    transfer_received_discrepancy:
      "Transferencia recibida con una diferencia de cantidad.",
    transfer_received:
      "Transferencia recibida.",
    transfer_receipt_failed:
      "No se pudo confirmar la recepción.",

    create_product: "Crear producto",
    initial_stock: "Inventario inicial",
    cost: "Costo",
    low_stock: "Stock mínimo",
    tracks_stock: "Controla inventario",

    // SALES / ANALYSIS
    sales_analysis: "Análisis de ventas",
    revenue: "Ingresos",
    profit: "Ganancia",
    tickets: "Tickets",
    avg_daily_revenue: "Promedio diario de ingresos",
    avg_daily_profit: "Promedio diario de ganancia",
    avg_ticket: "Ticket promedio",
    top_revenue: "Mayores ingresos",
    top_profit: "Mayor ganancia",
    top_volume: "Mayor volumen",
    no_data: "Sin datos",
    offline_cached_report:
      "Sin conexión — mostrando datos guardados el",
    offline_cached_ticket:
      "Sin conexión — mostrando detalles del ticket guardados el",
    offline_report_unavailable:
      "Este rango de fechas no está guardado en este dispositivo. Conéctese a internet y cárguelo una vez para poder verlo sin conexión.",
    offline_ticket_unavailable:
      "Los detalles de este ticket no están guardados en este dispositivo. Conéctese a internet y ábralo una vez para poder verlo sin conexión.",
    offline_login_invalid:
      "El correo o la contraseña son incorrectos.",
    offline_login_expired:
      "El acceso sin conexión de este dispositivo venció. Conéctese a internet e inicie sesión nuevamente.",
    offline_login_unavailable:
      "El acceso sin conexión no está disponible para esta cuenta en este dispositivo. Conéctese a internet e inicie sesión una vez primero.",
    offline_ledger_not_ready:
      "El historial local de ventas todavía no se ha descargado en este dispositivo. Conéctese a internet una vez para sincronizarlo.",
    offline_local_ledger:
      "Sin conexión — historial local sincronizado por última vez el",
    offline_preliminary_sales:
      "Los totales preliminares incluyen {count} venta(s) sin sincronizar. Se confirmarán después de la sincronización.",
    offline_pending_history:
      "Mostrando {count} venta(s) sin sincronizar de este dispositivo.",

    // PARETO
    investment: "Inversión",
    sales: "Ventas",
    pareto_desc_1:
      "El análisis de Pareto ayuda a identificar cuáles productos son más importantes.",
    pareto_desc_2:
      "Un pequeño número de productos generalmente representa la mayoría de los resultados.",
    pareto_desc_3: "Puede usar estos datos para:",
    pareto_focus: "Enfocarse en los productos más importantes",
    pareto_reduce: "Reducir dinero inmovilizado en productos lentos",
    pareto_improve: "Mejorar las decisiones de rentabilidad",

    // SEARCH / INPUT
    search_product: "Buscar producto...",
    search_inventory: "Buscar inventario...",
    search_product_or_id: "Buscar por nombre o ID del producto...",
    quantity: "Cantidad",
    notes: "Notas",
    note: "Nota",
    submit: "Guardar",
    cancel: "Cancelar",
    ok: "Aceptar",
    close: "Cerrar",
    confirm: "Confirmar",
    apply: "Aplicar",
    loading: "Cargando...",
    saving: "Guardando...",
    refresh: "Actualizar",
    review: "Revisar",
    details: "Detalles",
    actions: "Acciones",

    // INVENTORY
    stock: "Inventario",
    movement: "Movimientos",
    lowstock: "Stock bajo",
    pareto: "Pareto",
    deadstock: "Stock muerto",
    services: "Servicios",
    value: "Valor",
    qty: "Cant.",
    inv: "Inv.",
    no_issues: "Sin problemas",
    stock_label: "Stock",
    min: "Mín.",
    never: "Nunca",

    // NAV
    pos: "POS",
    history: "Historial",
    inventory: "Inventario",
    diagnostics: "Diagnóstico",
    products: "Productos",
    analysis: "Análisis",
    cash: "Caja",

    // SALES FLOW
    sales_history: "Historial de ventas",
    history_ticket_list: "Lista de tickets",
    history_product_list: "Lista de productos",
    history_quantity_sold: "Cant. vendida",
    history_total_profit: "Ganancia total",
    history_product_list_note: "Ventas antes de devoluciones (igual que la lista de tickets).",
    history_product_list_unavailable: "El resumen de tickets guardado no contiene el detalle por producto. Conéctese para sincronizar las ventas.",
    history_showing_range: "Mostrando fechas aplicadas:",
    history_incomplete: "El historial local puede estar incompleto hasta que termine la sincronización de ventas.",
    intake_history: "Historial de ingresos",
    sale: "Venta",
    intake: "Ingreso",
    finalize_sale: "Finalizar venta",
    finalize_intake: "Finalizar ingreso",
    change_calculator: "Calculadora de cambio",
    change_calculator_toggle: "Calcular cambio",
    change_calculator_help:
      "Solicita el efectivo recibido y calcula el cambio antes de finalizar ventas pagadas.",
    sale_total: "Total de venta",
    cash_received: "Efectivo recibido",
    change_due: "Cambio a entregar",
    amount_still_due: "Monto pendiente",
    paid: "Pagado",
    sale_ticket: "Ticket de venta",
    intake_ticket: "Ticket de ingreso",
    discount: "Descuento",
    loss_on_sale: "Pérdida en esta venta",
    sale_saved_pending:
      "Venta guardada localmente. Se sincronizará automáticamente cuando vuelva la conexión. No es necesario volver a registrarla.",

    sale_save_failed:
      "No se pudo guardar la venta. Inténtelo nuevamente.",

    // HISTORY / TICKET DETAILS
    ticket: "Ticket",
    date: "Fecha",
    product: "Producto",
    product_id: "ID del producto",
    product_lines: "Productos distintos",
    total_units: "Unidades totales",
    total_cost: "Costo total",
    sale_price: "Precio de venta",
    line_cost: "Costo de línea",
    totals: "Totales",
    no_intakes:
      "No se encontraron tickets de ingreso en este período.",

    // PRODUCT MOVEMENT SUMMARY
    product_movement_summary: "Resumen de movimientos de productos",
    initial: "Inicial",
    purchase: "Compra",
    transfer_in: "Transferencia entrante",
    transfer_out: "Transferencia saliente",
    adjustment_positive: "Ajuste +",
    adjustment_negative: "Ajuste -",
    stock_adjustment: "Ajuste de inventario",
    counted_total: "Total contado",
    counted_total_help:
      "Seleccione un producto e ingrese la existencia física total. VENDR calculará el ajuste.",
    calculated_adjustment: "Ajuste calculado",
    difference: "Diferencia",
    select: "Seleccionar",
    confirm_adjustment: "Confirmar ajuste",
    physical_count: "Conteo físico",
    damage_or_loss: "Daño o pérdida",
    found_stock: "Existencia encontrada",
    data_correction: "Corrección de datos",
    invalid_counted_stock:
      "Ingrese un total de inventario válido, entero e igual o mayor que cero.",
    stock_changed_recount:
      "El inventario cambió después de iniciar el conteo. Se cargó la existencia más reciente; vuelva a contar el producto.",
    stock_adjustment_completed:
      "Conteo de inventario registrado.",
    stock_adjustment_saved_pending:
      "Conteo guardado localmente y pendiente de sincronización.",
    stock_adjustment_failed:
      "No se pudo registrar el conteo de inventario.",
    final: "Final",
    no_product_movement:
      "No se encontraron movimientos de productos en este período.",

    // PRODUCT DIAGNOSTICS
    product_diagnostics: "Diagnóstico de productos",
    products_need_attention: "productos requieren atención",
    total_issues: "problemas totales",
    showing_products_with_issues:
      "Mostrando {products} productos con {issues} problemas coincidentes",
    no_diagnostic_issues:
      "No hay problemas de diagnóstico que coincidan con esta vista.",
    issue_fixed: "¡Problema corregido!",

    all: "Todos",
    price_less_than_cost: "Precio < costo",
    cost_equals_zero: "Costo = 0",
    price_equals_zero: "Precio = 0",
    negative_stock: "Stock negativo",

    price_below_cost: "Precio menor que el costo",
    cost_is_zero: "El costo es cero",
    price_is_zero: "El precio es cero",
    stock_is_negative: "El stock es negativo",

    review_cost_and_sale_price:
      "Revisar costo y precio de venta",
    enter_product_cost: "Ingresar costo del producto",
    enter_sale_price: "Ingresar precio de venta",
    verify_physical_stock: "Verificar existencias físicas",
    review_product: "Revisar producto",

    review_diagnostic_issue:
      "Revisar problema de diagnóstico",
    current_stock: "Stock actual",
    options: "Opciones",
    correct_physical_stock: "Existencia física correcta",
    apply_price_change: "Aplicar cambio de precio",
    apply_stock_adjustment: "Aplicar ajuste de inventario",
    price_still_below_cost:
      "Advertencia: el precio ingresado todavía es menor que el costo.",

    invalid_cost_price:
      "El costo y el precio deben ser números válidos iguales o mayores que cero.",
    invalid_correct_stock:
      "El stock correcto debe ser un número válido igual o mayor que cero.",
    same_stock_value:
      "El stock corregido es igual al stock actual.",
    could_not_load_diagnostics:
      "No se pudo cargar el diagnóstico de productos.",
    could_not_apply_price_correction:
      "No se pudo aplicar la corrección de precio.",
    could_not_apply_stock_correction:
      "No se pudo aplicar la corrección de inventario.",
    no_issues_to_export:
      "No hay problemas de diagnóstico para exportar.",

    // DIAGNOSTICS EXCEL EXPORT
    export_all_issues: "Exportar todos los problemas",
    vendr_product_diagnostics:
      "Diagnóstico de productos VENDR",
    store_id: "ID de tienda",
    exported: "Exportado",
    products_requiring_attention:
      "Productos que requieren atención",
    issue: "Problema",
    recommended_action: "Acción recomendada",
    reviewed: "Revisado",

    // REVISIÓN MAESTRA
    diagnostic_issues: "Problemas de productos",
    master_review: "Revisión maestra",
    master_review_subtitle:
      "Verifique la información principal y los proveedores de cada producto activo.",
    review_range: "Período de revisión",
    hide_reviewed: "Ocultar revisados",
    due_for_review: "Pendiente de revisión",
    never_reviewed: "Nunca revisado",
    reviewed_today: "Revisado hoy",
    reviewed_days_ago: "Revisado hace {days} días",
    master_review_search: "Buscar productos activos...",
    review_progress:
      "{reviewed} / {total} productos activos revisados en los últimos {days} días",
    review_due_count: "{due} pendientes de revisión",
    no_master_review_products: "No se encontraron productos activos.",
    no_products_due: "No hay productos pendientes en este período.",
    master_review_offline_read_only:
      "Sin conexión: la lista guardada está disponible solo para consulta. Reconéctese para editar, archivar o marcar productos como revisados.",
    master_review_load_failed: "No se pudo cargar la Revisión maestra.",
    master_review_save_failed: "No se pudo guardar esta revisión.",
    master_review_partial_failure:
      "Es posible que algunos cambios se hayan guardado, pero el producto no se marcó como revisado. Verifique los campos e inténtelo nuevamente.",
    master_review_whole_numbers:
      "El inventario y el mínimo deben ser números enteros iguales o mayores que cero.",
    untracked_stock_review_error:
      "No se puede ajustar el inventario mientras el control de inventario esté desactivado.",
    master_review_stock_note: "Conteo físico verificado en Revisión maestra.",
    save_mark_reviewed: "Guardar y marcar revisado",
    product_marked_reviewed: "Producto marcado como revisado.",
    archive_from_review: "Archivar producto",
    confirm_archive_review:
      "¿Archivar {product}? Las transacciones históricas se conservarán.",
    product_archived_from_review: "Producto archivado.",
    review_archive_failed: "No se pudo archivar este producto.",

    // CASH PANEL
    cash_balance: "Saldo de caja",
    strongbox_balance: "Saldo de caja fuerte",
    deposit: "Depositar",
    withdraw: "Retirar",
    adjust: "Ajustar",
    deposit_to_strongbox: "Depositar en caja fuerte",
    return_from_strongbox: "Regresar efectivo a caja",
    return_to_register: "Regresar a caja",
    withdraw_from_strongbox: "Retirar de caja fuerte",
    adjust_strongbox: "Ajustar caja fuerte",
    strongbox_adjustment_direction:
      "Dirección del ajuste de caja fuerte",
    strongbox_increase:
      "Aumentar saldo de caja fuerte",
    strongbox_decrease:
      "Disminuir saldo de caja fuerte",
    strongbox_adjustment_no_profit_effect:
      "Este movimiento corrige el saldo de caja fuerte y no cuenta como ingreso ni gasto.",
    expense: "Gasto",
    adjust_register: "Ajustar caja",
    move_cash: "Mover efectivo",
    adjustment_direction:
      "Dirección del ajuste",
    movement_direction:
      "Dirección del movimiento",
    register_increase:
      "Aumentar saldo de caja",
    register_decrease:
      "Disminuir saldo de caja",
    into_register: "Hacia la caja",
    out_of_register:
      "Fuera de la caja",
    cash_source:
      "Origen del efectivo",
    cash_destination:
      "Destino del efectivo",
    strongbox: "Caja fuerte",
    bank: "Banco",
    other_location: "Otro lugar",
    select_cash_location:
      "Seleccione el otro lugar del efectivo.",
    amount_greater_than_zero:
      "El monto debe ser mayor que cero.",
    adjustment_no_profit_effect:
      "Este movimiento corrige el saldo de caja y no cuenta como ingreso ni gasto.",
    cash_transfer_no_profit_effect:
      "Este movimiento traslada efectivo existente y no cuenta como ingreso ni gasto.",
    cash_movement_recorded:
      "Movimiento de efectivo registrado.",
    cash_movement_saved_pending:
      "Movimiento de efectivo guardado. Se sincronizará cuando haya conexión.",
    cash_movement_failed:
      "No se pudo guardar el movimiento de efectivo.",
    total_expense: "Gasto total",
    total_revenue: "Ingreso total",
    paid_from_register:
      "Pagado desde caja",
    received_in_register:
      "Recibido en caja",
    remaining_amount:
      "Monto restante",
    paid_from: "Pagado desde",
    received_at: "Recibido en",
    invalid_register_amount:
      "El monto de caja debe estar entre cero y el monto total.",
    select_external_source:
      "Seleccione el origen del monto fuera de caja.",

    // RETURN MODAL
    return_refund: "Devolución / Reembolso",
    refund: "Reembolso",
    return: "Devolución",
    amount: "Monto",
    select_product: "Seleccionar producto",
    enter_valid_amount: "Ingrese un monto válido",
    failed: "Error",
    linked_return: "Devolución vinculada a venta",
    unlinked_return: "Devolución de producto sin vínculo",
    find_sale_ticket: "Buscar ticket de venta",
    continue_without_ticket: "Sin ticket",
    refund_only: "Solo reembolso",
    ticket_number: "Número de ticket",
    date_range: "Rango de fechas",
    enter_ticket_number: "Ingrese un número de ticket",
    ticket_search_failed: "No se pudieron buscar los tickets. Las devoluciones vinculadas requieren conexión.",
    ticket_details_failed: "No se pudo cargar el ticket de venta.",
    no_tickets_found: "No se encontraron tickets de venta",
    search: "Buscar",
    select_return_quantity: "Seleccione al menos una cantidad para devolver",
    return_quantity: "Cantidad a devolver",
    purchased: "Comprado",
    already_returned: "Ya devuelto",
    refund_total: "Total a reembolsar",
    cash_sale: "Venta de contado",
    credit_sale: "Venta al fiado",
    debt_reduced: "Deuda reducida",
    cash_refund: "Reembolso en efectivo",
    linked_return_failed: "No se pudo completar la devolución vinculada.",
    unlinked_return_note_required: "Se requiere una nota al continuar sin ticket de venta.",

    // REVENUE / EXPENSE MODALS
    add_revenue: "Agregar ingreso",
    add_expense: "Agregar gasto",
    add_custom_category: "+ Agregar categoría personalizada",
    add_custom_expense_category:
      "Agregar categoría de gasto",
    add_custom_revenue_category:
      "Agregar categoría de ingreso",
    category_name: "Nombre de la categoría",
    counts_as_operating_expense:
      "Cuenta como gasto operativo",
    custom_category_name_required:
      "El nombre de la categoría es obligatorio.",
    custom_category_name_too_long:
      "El nombre debe tener 80 caracteres o menos.",
    custom_category_duplicate:
      "Ya existe una categoría personalizada con este nombre.",
    custom_category_requires_connection:
      "Se necesita conexión para crear una categoría. Las categorías guardadas siguen disponibles sin conexión.",
    custom_category_save_failed:
      "No se pudo guardar la categoría personalizada.",
    select_category: "Seleccione una categoría.",
    note_optional: "Nota (opcional)",
    failed_add_revenue: "Error al agregar ingreso",
    failed_add_expense: "Error al agregar gasto",
    movement_summary: "Resumen de movimientos",
    no_movements: "Sin movimientos",

    // CATEGORY LABELS
    owner_contribution: "Aporte del dueño",
    partner_investment: "Inversión de socio",
    loan_received: "Préstamo recibido",
    internal_transfer: "Transferencia interna",
    cash_adjustment: "Ajuste de caja",
    inventory_purchase: "Compra de mercadería",
    payroll: "Nómina",
    utilities: "Servicios básicos",
    taxes: "Impuestos",
    maintenance: "Mantenimiento",
    rent: "Renta",
    owner_draw: "Retiro del dueño",
    other: "Otros",
    product_movement: "Movimiento de Producto",
    review_queue: "Cola de revisión",
    priority: "Prioridad",
    reason: "Motivo",
    high: "Alta",
    medium: "Media",
    low: "Baja",
    weekly_brief: "Resumen Semanal",
    ai_reporting_not_enabled: "Los reportes con IA no están habilitados para esta tienda",
    ai_reporting_not_enabled_help: "Habilita la tienda antes de generar su primer resumen semanal.",
    ai_reporting_not_configured: "Los reportes con IA no están configurados",
    ai_reporting_not_configured_help: "Agrega la clave API de OpenAI al entorno del backend antes de generar reportes.",
    ai_report_load_failed: "No se pudieron cargar los reportes semanales.",
    ai_report_generate_failed: "No se pudo generar el reporte semanal.",
    no_weekly_reports: "Aún no hay resúmenes semanales",
    generate_weekly_report_help: "Genera un análisis de la última semana completa de lunes a domingo.",
    generate_weekly_report: "Generar reporte de la semana pasada",
    generating_report: "Generando reporte…",
    report_period: "Período del reporte",
    select_weekly_report: "Seleccionar reporte semanal",
    sales_performance: "Rendimiento de ventas",
    profitability: "Rentabilidad",
    cash_activity: "Actividad de caja",
    expense_activity: "Gastos registrados",
    inventory_activity: "Actividad de inventario",
    positive_signals: "Señales positivas",
    no_positive_signals: "No se identificaron señales positivas.",
    concerns: "Puntos de atención",
    no_concerns: "No se identificaron puntos de atención.",
    recommended_actions: "Acciones recomendadas",
    data_limitations: "Limitaciones de los datos",
    ai_report_disclaimer: "Interpretación generada con IA basada únicamente en datos calculados por VENDR. Revisa las recomendaciones antes de actuar.",
    alerts: "Alertas",
    growth: "Crecimiento",
    stability: "Estabilidad",
    shrinking: "En contracción",
    growing: "En crecimiento",
    stable: "Estable",
    review_panel: "Panel de revisión",
    open_panel: "Abrir panel",
    services_only: "Solo servicios",
    inventory_only: "Solo inventario",
    mixed_business: "Negocio mixto",
    insufficient_history: "Historial insuficiente",
    monthly_trend: "Tendencia mensual",
    quarterly_trend: "Tendencia trimestral",
    annual_trend: "Tendencia anual",
    negative_stock_alert: "Stock negativo",
    low_stock_alert: "Stock bajo",
    priority_low_stock_alert: "Producto prioritario con stock bajo",
    priority_low_stock_explanation: "Los productos prioritarios tienen stock bajo y están entre el 20 % de productos que se venden más rápido durante los últimos 30 días.",
    priority_reorder: "Reposición prioritaria",
    units_sold_last_30_days: "Unidades netas vendidas (30 días)",
    zero_cost_alert: "Costo en cero",
    zero_price_alert: "Precio en cero",
    high_adjustment_activity: "Alta actividad de ajustes de inventario",

    // CLIENTES
    clients: "Clientes",
    client: "Cliente",
    new_client: "Nuevo cliente",
    edit_client: "Editar cliente",
    client_name: "Nombre del cliente",
    contact: "Contacto",
    contact_name: "Nombre de contacto",
    phone: "Teléfono",
    whatsapp: "WhatsApp",
    address: "Dirección",
    tax_id: "NIT / Documento de identidad",
    credit_limit: "Límite de crédito",
    balance: "Saldo",
    status: "Estado",
    inactive: "Inactivo",
    show_inactive: "Mostrar inactivos",
    search_clients: "Buscar clientes...",
    no_clients: "No se han creado clientes.",
    no_clients_found: "No se encontraron clientes.",
    deactivate: "Desactivar",
    reactivate: "Reactivar",
    confirm_deactivate_client:
      "¿Desactivar este cliente? Su historial permanecerá disponible.",
    confirm_reactivate_client: "¿Reactivar este cliente?",
    overdue_balance: "Este cliente tiene un saldo vencido.",
    client_name_required: "El nombre del cliente es obligatorio.",
    invalid_credit_limit:
      "El límite de crédito debe ser igual o mayor que cero.",
    client_load_failed: "No se pudieron cargar los clientes.",
    client_save_failed: "No se pudo guardar el cliente.",
    client_status_failed:
      "No se pudo cambiar el estado del cliente.",
    select_client: "Seleccionar cliente...",
    walk_in_no_client: "Venta mostrador / Sin cliente",
    fiado: "Fiado",
    due_date: "Fecha de vencimiento",
    fiado_client_required:
      "Seleccione un cliente antes de registrar una venta fiada.",
    confirm_enable_fiado:
      "¿Registrar esta venta como fiado para {client}?",
    confirm_disable_fiado:
      "¿Quitar el estado de fiado de esta venta?",
    credit_limit_warning:
      "{client} actualmente debe ${balance}. Este fiado elevaría el saldo a ${projected}, superando el límite de crédito de ${limit}. ¿Desea continuar de todos modos?",
    account: "Cuenta",
    outstanding_balance: "Saldo pendiente",
    loading_credit_tickets: "Cargando tickets de fiado...",
    no_credit_tickets: "Este cliente no tiene tickets de fiado.",
    original_amount: "Original",
    amount_paid: "Pagado",
    remaining_balance: "Saldo",
    unpaid: "Sin pagar",
    partial: "Parcial",
    overdue: "Vencido",
    record_payment: "Registrar pago",
    payment_amount: "Monto del pago",
    full_balance: "Saldo completo",
    confirm_payment: "Confirmar pago",
    invalid_payment_amount:
      "Ingrese un monto de pago mayor que cero.",
    payment_exceeds_balance:
      "El pago no puede superar el saldo pendiente.",
    credit_tickets_load_failed:
      "No se pudieron cargar los tickets de fiado.",
    credit_payment_failed: "No se pudo registrar el pago.",

    // PROVEEDORES
    suppliers: "Proveedores",
    supplier: "Proveedor",
    supplier_list: "Lista de proveedores",
    new_supplier: "Nuevo proveedor",
    supplier_name: "Nombre del proveedor",
    search_suppliers: "Buscar proveedores...",
    no_suppliers: "No se han creado proveedores.",
    no_suppliers_found: "No se encontraron proveedores.",
    supplier_name_required:
      "El nombre del proveedor es obligatorio.",
    supplier_created: "Proveedor creado correctamente.",
    supplier_load_failed:
      "No se pudieron cargar los proveedores.",
    supplier_create_failed: "No se pudo crear el proveedor.",
        // RENDIMIENTO DEL PRODUCTO
    product_performance:
      "Rendimiento del producto",
    product_performance_load_failed:
      "No se pudo cargar el rendimiento del producto.",
    loading_product_performance:
      "Cargando rendimiento del producto...",

    created: "Creado",
    current_cost: "Costo actual",
    current_price: "Precio actual",

    start_date: "Fecha inicial",
    end_date: "Fecha final",
    invalid_date_range:
      "La fecha inicial no puede ser posterior a la fecha final.",

    net_revenue: "Ingresos netos",
    net_profit: "Ganancia neta",
    net_units: "Unidades netas",
    net_margin: "Margen neto",

    gross_sales: "Ventas brutas",
    gross_units_sold:
      "Unidades brutas vendidas",
    sale_tickets: "Tickets de venta",
    average_selling_price:
      "Precio promedio de venta",
    cost_of_goods: "Costo de ventas",
    margin: "Margen",

    product_returns:
      "Devoluciones de producto",
    units_returned: "Unidades devueltas",
    returned_revenue: "Ingresos revertidos",
    restored_cost: "Costo restituido",
    returned_profit: "Ganancia revertida",
    return_tickets:
      "Tickets de devolución",

    sales_velocity: "Velocidad de venta",
    units_per_day: "Unidades / Día",
    units_per_week: "Unidades / Semana",
    period_days: "Días del período",

    price_changes: "Cambios de precio",
    price_history: "Historial de precios",
    no_price_changes_period:
      "No se registraron cambios de precio en este período.",
    lowest_price: "Mínimo",
    highest_price: "Máximo",
    price_range: "Rango",

    generic_refunds_excluded_note:
      "Los reembolsos únicamente de caja se excluyen porque no están vinculados a productos individuales.",

    // PROVEEDORES DE PRODUCTOS
    product_suppliers: "Proveedores de productos",
    search_products: "Buscar productos...",
    loading_products: "Cargando productos...",
    unable_load_products: "No se pudieron cargar los productos.",
    unable_load_suppliers:
      "No se pudieron cargar los proveedores.",
    unable_load_assigned_suppliers:
      "No se pudieron cargar los proveedores asignados.",
    select_supplier_before_saving:
      "Seleccione un proveedor antes de guardar.",
    unable_assign_supplier: "No se pudo asignar el proveedor.",
    confirm_remove_supplier_product:
      "¿Quitar a {supplier} de {product}?",
    unable_remove_supplier: "No se pudo quitar el proveedor.",
    confirm_remove_preferred:
      "¿Quitar a {supplier} como proveedor preferido? Este producto quedará sin proveedor preferido.",
    confirm_change_preferred:
      "¿Establecer a {supplier} como proveedor preferido en lugar de {current_supplier}?",
    confirm_make_preferred:
      "¿Establecer a {supplier} como proveedor preferido?",
    unable_update_preferred:
      "No se pudo actualizar el proveedor preferido.",
    preferred_supplier: "Proveedor preferido",
    last_cost: "Último costo",
    supply_cycle: "Ciclo de suministro",
    no_products_found: "No se encontraron productos.",
    manage_suppliers_for: "Administrar proveedores de {product}",
    close_supplier_assignment: "Cerrar asignación de proveedores",
    loading_assigned_suppliers:
      "Cargando proveedores asignados...",
    assigned_suppliers: "Proveedores asignados",
    no_suppliers_assigned:
      "Este producto no tiene proveedores asignados.",
    preferred: "Preferido",
    supplier_sku: "SKU del proveedor",
    lead_time: "Tiempo de entrega",
    remove_preferred_status: "Quitar estado de proveedor preferido",
    make_preferred_supplier: "Establecer como proveedor preferido",
    preferred_supplier_aria:
      "{supplier} es el proveedor preferido. Presione para quitar este estado.",
    make_preferred_supplier_aria:
      "Establecer a {supplier} como proveedor preferido.",
    days: "días",
    removing: "Quitando...",
    remove: "Quitar",
    assign_supplier: "Asignar proveedor",
    no_active_suppliers: "No hay proveedores activos disponibles.",
    all_suppliers_assigned:
      "Todos los proveedores activos ya están asignados a este producto.",
    select_supplier: "Seleccionar proveedor...",
    lead_time_days: "Tiempo de entrega (días)",
    clear: "Limpiar",
  },
};
