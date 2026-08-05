import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { RegistrationFee } from "@/data/fees";

export interface RegistrationTableProps {
  /** Fee entries to render. */
  fees: RegistrationFee[];
}

/**
 * RegistrationTable renders the early-bird vs regular fee comparison.
 */
export default function RegistrationTable({ fees }: RegistrationTableProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/40 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-brand-background-alt/60 dark:bg-slate-900/60">
            <TableRow className="border-b border-slate-200 dark:border-white/10 hover:bg-transparent">
              <TableHead className="w-[45%] font-semibold text-brand-primary py-4">Category</TableHead>
              <TableHead className="text-right font-semibold text-brand-primary py-4">Early Bird</TableHead>
              <TableHead className="text-right font-semibold text-brand-primary py-4">Regular</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fees.map((fee, idx) => (
              <TableRow 
                key={fee.id} 
                className={idx % 2 === 0 ? "bg-white dark:bg-transparent hover:bg-slate-50/50" : "bg-brand-background-alt/30 dark:bg-white/5 hover:bg-slate-50/50"}
              >
                <TableCell className="font-medium text-brand-text-heading py-4">{fee.category}</TableCell>
                <TableCell className="text-right font-semibold text-brand-text-heading py-4">{fee.earlyBird}</TableCell>
                <TableCell className="text-right font-semibold text-brand-text-heading py-4">{fee.regular}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="px-6 py-3 bg-brand-background-alt/50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 text-center">
        Note: fees are inclusive of GST.
      </div>
    </div>
  );
}

