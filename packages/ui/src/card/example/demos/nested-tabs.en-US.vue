<script setup lang="ts">
const rows = [
  ['2025 Q4', '26.25', '+64.2%', '26.5%', '-0.03'],
  ['2026 Q1', '18.12', '-31.0%', '24.6%', '0.82'],
  ['2026 Q2', '16.77', '-7.4%', '25.1%', '-0.12'],
]
const columns = [
  'Quarter',
  'Revenue(hundred million)',
  'Quarter-over-quarter',
  'Gross margin',
  'Net profit(hundred million)',
].map((title, index) => ({
  title,
  dataIndex: String(index),
  minWidth: 104,
}))
const records = rows.map((row) => ({ ...row, key: row[0] }))
</script>

<template>
  <mp-card title="Third-quarter outlook" :heading-level="2" class="nested-card-demo" :elevation="false">
    <template #title-action><span class="report-date">2026-08</span></template>
    <mp-tabs
      swipeable
      default-value="performance"
      :item-style="{ padding: '16px 0 0' }"
      tab-list-aria-label="Analysis dimension"
    >
      <mp-tab-pane name="industry" title="Supply chain">
        <mp-section title="Supply chain trends" size="sm" :heading-level="3">
          <mp-space direction="column" size="lg" align="stretch">
            <mp-section title="Upstream · Raw materials" size="sm" :heading-level="4" variant="plain" show-marker>
              <p>Track changes in copper, steel and plastic costs.</p>
            </mp-section>
            <mp-section title="Downstream · Retail channels" size="sm" :heading-level="4" variant="plain" show-marker>
              <p>Track inventory, promotions and new product sales.</p>
            </mp-section>
          </mp-space>
        </mp-section>
      </mp-tab-pane>
      <mp-tab-pane name="performance" title="Performance">
        <mp-space direction="column" size="lg" align="stretch">
          <mp-section title="Quarterly figures from cumulative totals)" size="sm" :heading-level="3">
            <div data-tabs-no-swipe style="touch-action: pan-x pan-y">
              <mp-table :columns="columns" :data="records" :pagination="false" />
            </div>
            <p class="report-note">Sample data · Unit: CNY 100 million</p>
          </mp-section>
          <mp-section title="Business summary" size="sm" :heading-level="3">
            <p>Quarterly revenue 16.77 hundred million yuan, gross margin 25.1%.</p>
          </mp-section>
        </mp-space>
      </mp-tab-pane>
      <mp-tab-pane name="capital" title="Holdings and flows">
        <mp-section title="Fund flows" size="sm" :heading-level="3"
          >Institutional holdings are not yet available for this period.</mp-section
        >
      </mp-tab-pane>
      <mp-tab-pane name="technical" title="Technology">
        <mp-section title="Technical analysis" size="sm" :heading-level="3">No technical analysis data.</mp-section>
      </mp-tab-pane>
    </mp-tabs>
  </mp-card>
</template>

<style scoped>
.nested-card-demo {
  inline-size: 100%;
  min-inline-size: 0;
}
.report-date {
  white-space: nowrap;
  font-size: 12px;
}
.report-note {
  margin-block-start: 8px;
}
p {
  margin: 0;
}
</style>
