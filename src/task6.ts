type Invoice = { id: string; amount: number; status: 'paid' | 'free' }
type Totals = Record<Invoice['status'], number>

function sumByStatus(invoices: Invoice[]): Totals {
  return invoices.reduce<Totals>((totals, invoice) => {
    totals[invoice.status] += invoice.amount
    return totals
  }, { paid: 0, free: 0 })
}

console.log(sumByStatus([
  { id: '1', amount: 120, status: 'paid' },
  { id: '2', amount: 80, status: 'paid' },
  { id: '3', amount: 30, status: 'free' }
]))

export {}
