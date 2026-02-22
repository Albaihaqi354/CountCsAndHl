// SKU Data Source — Full List
// factor = contain per pcs (HL per CS pack)
// Converter 1: HL = CS × factor
// Converter 2: CS = HL ÷ factor  (rounded)

export const SKU_LIST = [
    // ── AB Brand ──────────────────────────────────────────────────────────────
    { sku: 'AB1D', brand: 'AB', contain: '620ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '620 ml', factor: 0.0744, desc: 'Large Bottle' },
    { sku: 'AB1P', brand: 'AB', contain: '620ml - Crate', packing: 'Crate', unitPacking: 'Bottle', volume: '620 ml', factor: 0.0992, desc: 'Large Bottle' },
    { sku: 'AB3D', brand: 'AB', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'AB3P', brand: 'AB', contain: '330ml - Crate', packing: 'Crate', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'ABC1', brand: 'AB', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can' },
    { sku: 'ABC1/4', brand: 'AB', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can Multipack' },
    { sku: 'ABC2', brand: 'AB', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'ABC3', brand: 'AB', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'ABC3/6', brand: 'AB', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },
    { sku: 'ABV1', brand: 'AB', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'ABV2', brand: 'AB', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── ABL Brand ─────────────────────────────────────────────────────────────
    { sku: 'ABL2D', brand: 'ABL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'ABLC2', brand: 'ABL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'ABLC2/6', brand: 'ABL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can Multipack' },
    { sku: 'ABLC3', brand: 'ABL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'ABLC3/6', brand: 'ABL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },

    // ── ABP Brand ─────────────────────────────────────────────────────────────
    { sku: 'ABP2D', brand: 'ABP', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'ABPC3', brand: 'ABP', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'ABPC3/6', brand: 'ABP', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },

    // ── AS Brand ──────────────────────────────────────────────────────────────
    { sku: 'AS1D', brand: 'AS', contain: '620ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '620 ml', factor: 0.0744, desc: 'Large Bottle' },
    { sku: 'AS1P', brand: 'AS', contain: '620ml - Crate', packing: 'Crate', unitPacking: 'Bottle', volume: '620 ml', factor: 0.0992, desc: 'Large Bottle' },
    { sku: 'AS2D', brand: 'AS', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'AS2P', brand: 'AS', contain: '330ml - Crate', packing: 'Crate', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'ASC2', brand: 'AS', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'ASC3', brand: 'AS', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'ASC3/6', brand: 'AS', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },
    { sku: 'ASV1', brand: 'AS', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'ASV2', brand: 'AS', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── AT Brand ──────────────────────────────────────────────────────────────
    { sku: 'ATV2', brand: 'AT', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── CB Brand ──────────────────────────────────────────────────────────────
    { sku: 'CB2D', brand: 'CB', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'CBC1', brand: 'CB', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can' },
    { sku: 'CBC1/4', brand: 'CB', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can' },
    { sku: 'CBC2', brand: 'CB', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'CBC3', brand: 'CB', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'CBC3/4', brand: 'CB', contain: '320ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },
    { sku: 'CBR1D', brand: 'CB', contain: '640ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '640 ml', factor: 0.0768, desc: 'Large Bottle' },
    { sku: 'CBV1', brand: 'CB', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'CBV2', brand: 'CB', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── CN Brand ──────────────────────────────────────────────────────────────
    { sku: 'CN2D', brand: 'CN', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'CNC2', brand: 'CN', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'CNC2/4', brand: 'CN', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can Multipack' },
    { sku: 'CNC3', brand: 'CN', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'CNV1', brand: 'CN', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'CNV2', brand: 'CN', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── KP Brand ──────────────────────────────────────────────────────────────
    { sku: 'KP1D', brand: 'KP', contain: '620ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '620 ml', factor: 0.0744, desc: 'Large Bottle' },

    // ── SL Brand ──────────────────────────────────────────────────────────────
    { sku: 'SL2D', brand: 'SL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'SLC1', brand: 'SL', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can' },
    { sku: 'SLC2', brand: 'SL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'SLC3', brand: 'SL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'SLC3/4', brand: 'SL', contain: '330ml - Box', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },
    { sku: 'SLV1', brand: 'SL', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'SLV2', brand: 'SL', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── SM Brand ──────────────────────────────────────────────────────────────
    { sku: 'SM2D', brand: 'SM', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
    { sku: 'SMC1', brand: 'SM', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can' },
    { sku: 'SMC1/4', brand: 'SM', contain: '500ml - Can', packing: 'Box', unitPacking: 'Can', volume: '500 ml', factor: 0.1200, desc: 'King Can Multipack' },
    { sku: 'SMC2', brand: 'SM', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '330 ml', factor: 0.0792, desc: 'Small Can' },
    { sku: 'SMC3', brand: 'SM', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can' },
    { sku: 'SMC3/4', brand: 'SM', contain: '330ml - Can', packing: 'Box', unitPacking: 'Can', volume: '320 ml', factor: 0.0768, desc: 'Small Can Multipack' },
    { sku: 'SMP1D', brand: 'SM', contain: '640ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '640 ml', factor: 0.0768, desc: 'Large Bottle' },
    { sku: 'SMV1', brand: 'SM', contain: '20 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '20 ltr', factor: 0.2000, desc: 'Draft 20 Ltr' },
    { sku: 'SMV2', brand: 'SM', contain: '30 ltr - Keg', packing: 'Keg', unitPacking: 'Barrel', volume: '30 ltr', factor: 0.3000, desc: 'Draft 30 Ltr' },

    // ── SMB Brand ─────────────────────────────────────────────────────────────
    { sku: 'SMB2D', brand: 'SMB', contain: '330ml - Box', packing: 'Box', unitPacking: 'Bottle', volume: '330 ml', factor: 0.0792, desc: 'Small Bottle' },
]

// Quick lookup map: SKU → data
export const SKU_MAP = Object.fromEntries(SKU_LIST.map(item => [item.sku, item]))

// Unique brand list
export const BRANDS = [...new Set(SKU_LIST.map(s => s.brand))].sort()
