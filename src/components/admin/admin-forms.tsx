import { addInternalNote, updateManualQuote, updateQuoteRequestStatus } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";

export function StatusUpdateForm({ quoteRequestId, currentStatus }: { quoteRequestId: string; currentStatus: string }) {
  return (
    <form action={updateQuoteRequestStatus} className="grid gap-3 rounded-lg border bg-card p-5">
      <input type="hidden" name="quoteRequestId" value={quoteRequestId} />
      <Label htmlFor="status">Status</Label>
      <Select id="status" name="status" defaultValue={currentStatus}>
        <option value="new">New</option>
        <option value="reviewing">Reviewing</option>
        <option value="needs_info">Needs Info</option>
        <option value="quoted">Quoted</option>
        <option value="accepted">Accepted</option>
        <option value="declined">Declined</option>
        <option value="archived">Archived</option>
      </Select>
      <Label htmlFor="customerMessage">Customer message draft</Label>
      <Textarea id="customerMessage" name="customerMessage" placeholder="Optional note to save internally before texting/emailing manually." />
      <Button type="submit" variant="accent">
        Update Status
      </Button>
    </form>
  );
}

export function InternalNoteForm({ quoteRequestId }: { quoteRequestId: string }) {
  return (
    <form action={addInternalNote} className="grid gap-3 rounded-lg border bg-card p-5">
      <input type="hidden" name="quoteRequestId" value={quoteRequestId} />
      <Label htmlFor="note">Internal note</Label>
      <Textarea id="note" name="note" required placeholder="What did you decide, ask, or notice?" />
      <Button type="submit">Add Note</Button>
    </form>
  );
}

export function ManualQuoteForm({ quoteRequestId }: { quoteRequestId: string }) {
  return (
    <form action={updateManualQuote} className="grid gap-3 rounded-lg border bg-card p-5">
      <input type="hidden" name="quoteRequestId" value={quoteRequestId} />
      <div className="grid gap-3 sm:grid-cols-2">
        <MoneyField name="labor" label="Labor" />
        <MoneyField name="parts" label="Parts" />
        <MoneyField name="travelFee" label="Travel fee" />
        <MoneyField name="shopFee" label="Shop fee" />
        <MoneyField name="disposalFee" label="Disposal fee" />
        <MoneyField name="tax" label="Tax" />
      </div>
      <MoneyField name="total" label="Total" />
      <Label htmlFor="customerMessageQuote">Customer-facing message</Label>
      <Textarea id="customerMessageQuote" name="customerMessage" placeholder="Draft a manual quote message. Sending remains manual in Phase 1." />
      <Label htmlFor="internalBreakdown">Internal breakdown</Label>
      <Textarea id="internalBreakdown" name="internalBreakdown" placeholder="Parts assumptions, labor notes, flags, or follow-up questions." />
      <Button type="submit" variant="accent">
        Save Manual Quote
      </Button>
    </form>
  );
}

function MoneyField({ name, label }: { name: string; label: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} inputMode="decimal" placeholder="0.00" />
    </div>
  );
}
