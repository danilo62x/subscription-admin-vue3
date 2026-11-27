<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral de assinaturas e billing dos últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova assinatura
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="MRR" value="R$ 124.870" icon="dollar" accent="brand" trend="up" trend-value="8,3%" />
      <StatsCard title="Assinaturas Ativas" value="2.341" icon="refresh-cw" accent="success" trend="up" trend-value="5,2%" />
      <StatsCard title="Churn Rate" value="2,4%" icon="trending-down" accent="warning" trend="down" trend-value="0,3 p.p." />
      <StatsCard title="Novos Clientes" value="183" icon="users" accent="info" trend="up" trend-value="12,1%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="MRR Mensal" subtitle="Evolução da receita recorrente" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in mrrChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-24 text-right text-sm font-medium text-heading">
              R$ {{ row.amount }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Distribuição por Plano" subtitle="Assinaturas ativas por tipo" icon="tag">
        <ul class="space-y-4">
          <li v-for="plan in planDistribution" :key="plan.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="plan.bg"
              >
                {{ plan.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ plan.label }}</p>
                <p class="text-xs text-muted">{{ plan.count }} assinantes</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="plan.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ plan.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Assinaturas Recentes" subtitle="Últimas movimentações registradas" icon="refresh-cw">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">Plano</th>
              <th class="py-3 pr-4 font-medium">Valor/mês</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Próx. Cobrança</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentSubscriptions" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.plan }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.amount }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.status),
                  ]"
                >
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.nextBilling }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const mrrChart = [
  { label: 'Jan', value: 58, amount: '98.210' },
  { label: 'Fev', value: 65, amount: '104.560' },
  { label: 'Mar', value: 70, amount: '109.340' },
  { label: 'Abr', value: 78, amount: '115.780' },
  { label: 'Mai', value: 85, amount: '120.430' },
  { label: 'Jun', value: 93, amount: '124.870' },
]

const planDistribution = [
  { label: 'Starter', count: '842', delta: '+4,1%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Pro', count: '1.105', delta: '+7,8%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Business', count: '318', delta: '+2,3%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Enterprise', count: '76', delta: '-0,5%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
]

const recentSubscriptions = [
  { id: 1, name: 'Marina Costa', initials: 'MC', plan: 'Pro', amount: '199,00', status: 'Ativa', nextBilling: '28/07/2026' },
  { id: 2, name: 'Lucas Pereira', initials: 'LP', plan: 'Starter', amount: '49,00', status: 'Pendente', nextBilling: '01/07/2026' },
  { id: 3, name: 'Aline Souza', initials: 'AS', plan: 'Business', amount: '499,00', status: 'Ativa', nextBilling: '05/07/2026' },
  { id: 4, name: 'Rafael Lima', initials: 'RL', plan: 'Enterprise', amount: '1.490,00', status: 'Inadimplente', nextBilling: '20/06/2026' },
  { id: 5, name: 'Bianca Rocha', initials: 'BR', plan: 'Pro', amount: '199,00', status: 'Ativa', nextBilling: '10/07/2026' },
]

function statusClass(status: string) {
  if (status === 'Ativa') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
