const contact = {
  name: "عطریات آرام",
  organization: "Aram Perfumes",
  phone1: "+93799464922",
  phone2: "+93728028093",
  address: "بازارچه شش‌متری محله حاجی عباس، بین کوچه ۸ و ۹",
  city: "هرات",
  country: "افغانستان",
  instagram: "https://www.instagram.com/aramperfumes.official",
  telegram: "https://t.me/Mostafa_Aram"
};

const button = document.getElementById("saveContact");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

function escapeVCard(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function saveContact() {
  // A browser cannot silently write directly into a phone's Contacts app.
  // This creates a standard .vcf contact file that Android/iPhone can import.
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCard(contact.name)}`,
    `ORG:${escapeVCard(contact.organization)}`,
    `TEL;TYPE=CELL,VOICE:${contact.phone1}`,
    `TEL;TYPE=CELL,VOICE:${contact.phone2}`,
    `ADR;TYPE=WORK:;;${escapeVCard(contact.address)};${escapeVCard(contact.city)};;${escapeVCard(contact.country)}`,
    `URL:${contact.instagram}`,
    `URL:${contact.telegram}`,
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Aram-Perfumes-Contact.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);

  showToast("مخاطب ساخته شد؛ فایل را باز کنید تا در مخاطبین ذخیره شود.");
}

button.addEventListener("click", saveContact);
