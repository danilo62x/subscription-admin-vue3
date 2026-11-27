<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Faturas</h1>
        <p class="mt-1 text-sm text-muted">
          Histórico completo de cobranças, pagamentos e reembolsos.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button class="inline-flex h-10 items-center gap-2 rounded-lg border border-themed bg-card-bg px-4 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
          <IconBase name="download" :size="16" /> Exportar CSV
        </button>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Emitir fatura
        </button>
      </div>
    </div>

    <CardComponent title="Todas as faturas" subtitle="Filtre por status ou período de cobrança" icon="dollar">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar fatura..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option value="Pago">Pago</option>
            <option value="Pendente">Pendente</option>
            <option value="Vencido">Vencido</option>
            <option value="Reembolsado">Reembolsado</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'fatura selecionada' : 'faturas selecionadas' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar PDF</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Nº Fatura</th>
              <th class="py-3 pr-4 font-medium">Cliente</th>
              <th class="py-3 pr-4 font-medium">Plano</th>
              <th class="py-3 pr-4 font-medium">Valor</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Emissão</th>
              <th class="py-3 pr-4 font-medium">Vencimento</th>
              <th class="py-3 pr-4 font-medium">Método</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">FAT-{{ row.id.padStart(6, '0') }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="font-medium text-heading">{{ row.customer }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">
                <span class="inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {{ row.plan }}
                </span>
              </td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.amount }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.issuedAt }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.dueDate }}</td>
              <td class="py-3 pr-4">
                <span class="inline-flex items-center gap-1 text-xs text-muted">
                  <IconBase :name="methodIcon(row.method)" :size="14" />
                  {{ row.method }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Visualizar">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800" title="Baixar PDF">
                    <IconBase name="download" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15" title="Cancelar">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="10" class="py-8 text-center text-sm text-muted">
                Nenhuma fatura encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} faturas</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">3</button>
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
onMounted(() => ui.setPageTitle('Faturas'))

const rows = [
  { id: '1', initials: 'MC', customer: 'Marina Costa', plan: 'Pro', amount: '199,00', status: 'Pago', issuedAt: '01/06/2026', dueDate: '08/06/2026', method: 'Cartão' },
  { id: '2', initials: 'LP', customer: 'Lucas Pereira', plan: 'Starter', amount: '49,00', status: 'Pendente', issuedAt: '15/06/2026', dueDate: '22/06/2026', method: 'PIX' },
  { id: '3', initials: 'AS', customer: 'Aline Souza', plan: 'Business', amount: '499,00', status: 'Pago', issuedAt: '10/06/2026', dueDate: '17/06/2026', method: 'Cartão' },
  { id: '4', initials: 'RL', customer: 'Rafael Lima', plan: 'Enterprise', amount: '1.490,00', status: 'Vencido', issuedAt: '20/05/2026', dueDate: '27/05/2026', method: 'Boleto' },
  { id: '5', initials: 'BR', customer: 'Bianca Rocha', plan: 'Pro', amount: '199,00', status: 'Pago', issuedAt: '05/06/2026', dueDate: '12/06/2026', method: 'PIX' },
  { id: '6', initials: 'PA', customer: 'Pedro Alves', plan: 'Starter', amount: '49,00', status: 'Cancelado', issuedAt: '01/05/2026', dueDate: '08/05/2026', method: 'Cartão' },
  { id: '7', initials: 'CM', customer: 'Carla Mendes', plan: 'Business', amount: '499,00', status: 'Pago', issuedAt: '18/06/2026', dueDate: '25/06/2026', method: 'Cartão' },
  { id: '8', initials: 'TF', customer: 'Tiago Ferreira', plan: 'Pro', amount: '199,00', status: 'Pago', issuedAt: '22/06/2026', dueDate: '29/06/2026', method: 'PIX' },
  { id: '9', initials: 'JN', customer: 'Juliana Nunes', plan: 'Starter', amount: '49,00', status: 'Pendente', issuedAt: '20/06/2026', dueDate: '27/06/2026', method: 'Boleto' },
  { id: '10', initials: 'GO', customer: 'Gustavo Oliveira', plan: 'Enterprise', amount: '1.490,00', status: 'Pago', issuedAt: '01/06/2026', dueDate: '08/06/2026', method: 'Cartão' },
  { id: '11', initials: 'AS', customer: 'Aline Souza', plan: 'Business', amount: '499,00', status: 'Reembolsado', issuedAt: '10/05/2026', dueDate: '17/05/2026', method: 'Cartão' },
  { id: '12', initials: 'MC', customer: 'Marina Costa', plan: 'Pro', amount: '199,00', status: 'Pago', issuedAt: '01/05/2026', dueDate: '08/05/2026', method: 'Cartão' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.customer.toLowerCase().includes(search.value.toLowerCase()) && !r.id.includes(search.value)) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Pago') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (status === 'Vencido') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  if (status === 'Reembolsado') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}

function methodIcon(method: string) {
  if (method === 'Cartão') return 'credit-card'
  if (method === 'PIX') return 'zap'
  return 'file-text'
}
</script>
