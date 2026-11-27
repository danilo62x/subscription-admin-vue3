<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Planos</h1>
        <p class="mt-1 text-sm text-muted">
          Configure os planos de assinatura, preços e funcionalidades disponíveis.
        </p>
      </div>
      <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
        <IconBase name="plus" :size="16" /> Novo plano
      </button>
    </div>

    <CardComponent title="Planos cadastrados" subtitle="Gerencie preços, limites e permissões de cada plano" icon="tag">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar plano..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Legado">Legado</option>
          </select>
        </div>
      </template>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Plano</th>
              <th class="py-3 pr-4 font-medium">Preço/mês</th>
              <th class="py-3 pr-4 font-medium">Preço/ano</th>
              <th class="py-3 pr-4 font-medium">Assinantes</th>
              <th class="py-3 pr-4 font-medium">MRR</th>
              <th class="py-3 pr-4 font-medium">Trial</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Criado em</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div>
                  <p class="font-semibold text-heading">{{ row.name }}</p>
                  <p class="text-xs text-muted">{{ row.description }}</p>
                </div>
              </td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.priceMonthly }}</td>
              <td class="py-3 pr-4">R$ {{ row.priceYearly }}</td>
              <td class="py-3 pr-4">{{ row.subscribers }}</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.mrr }}</td>
              <td class="py-3 pr-4">
                <span v-if="row.trial" class="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                  {{ row.trial }} dias
                </span>
                <span v-else class="text-muted">—</span>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.createdAt }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">
                Nenhum plano encontrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} planos</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Planos'))

const rows = [
  { id: '1', name: 'Starter', description: 'Ideal para freelancers e pequenas equipes', priceMonthly: '49,00', priceYearly: '470,40', subscribers: 842, mrr: '41.258,00', trial: 14, status: 'Ativo', createdAt: '01/01/2024' },
  { id: '2', name: 'Pro', description: 'Para equipes em crescimento', priceMonthly: '199,00', priceYearly: '1.910,40', subscribers: 1105, mrr: '219.895,00', trial: 14, status: 'Ativo', createdAt: '01/01/2024' },
  { id: '3', name: 'Business', description: 'Para empresas de médio porte', priceMonthly: '499,00', priceYearly: '4.790,40', subscribers: 318, mrr: '158.682,00', trial: 30, status: 'Ativo', createdAt: '15/03/2024' },
  { id: '4', name: 'Enterprise', description: 'Para grandes organizações com SLA', priceMonthly: '1.490,00', priceYearly: '14.304,00', subscribers: 76, mrr: '113.240,00', trial: null, status: 'Ativo', createdAt: '01/06/2024' },
  { id: '5', name: 'Micro', description: 'Plano legado — descontinuado', priceMonthly: '19,00', priceYearly: '182,40', subscribers: 23, mrr: '437,00', trial: 7, status: 'Legado', createdAt: '01/01/2023' },
]

const search = ref('')
const statusFilter = ref('')

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.name.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Inativo') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}
</script>
