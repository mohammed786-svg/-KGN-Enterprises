"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildEnquiryMessage, business, services } from "@/lib/data";
import { MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

export function EnquireForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(services[0].title);
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error("Please add your name and phone number.");
      return;
    }
    const text = buildEnquiryMessage({
      name: name.trim(),
      phone: phone.trim(),
      service,
      message: message.trim() || undefined,
    });
    if (business.whatsappUrl) {
      toast.success("Opening WhatsApp…");
      window.open(
        `${business.whatsappUrl}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }
    void navigator.clipboard.writeText(text);
    toast.success("Enquiry copied — share it on WhatsApp or call us.");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            required
            className="rounded-xl"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            required
            inputMode="tel"
            className="rounded-xl"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="service">Service</Label>
        <select
          id="service"
          className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Details</Label>
        <Textarea
          id="message"
          rows={4}
          className="rounded-xl"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Material type, quantity, site location…"
        />
      </div>
      <Button
        type="submit"
        className="gap-2 rounded-full bg-gold font-bold text-navy hover:bg-gold-dark"
      >
        <MessageCircle className="size-4" />
        {business.whatsappUrl ? "Send on WhatsApp" : "Copy enquiry"}
      </Button>
    </form>
  );
}
