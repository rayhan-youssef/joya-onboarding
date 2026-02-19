'use client';

interface FileUploadProps {
  label: string;
  accept?: string;
  maxSize?: string;
  value?: File | null;
  onChange?: (file: File | null) => void;
}

export function FileUpload({ label, accept = 'application/pdf,image/jpeg,image/png', maxSize = '5MB', value, onChange }: FileUploadProps) {
  return (
    <label className="block border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-joya-orange transition-colors">
      <input
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onChange?.(e.target.files?.[0] ?? null)}
      />
      <div className="text-center text-gray-500">
        <p className="text-2xl mb-2">↑</p>
        <p className="font-medium text-gray-700">{label}</p>
        <p className="text-xs mt-1">
          {accept.replace('application/pdf,', 'PDF, ').replace('image/', '')} (max {maxSize})
        </p>
        {value && <p className="text-joya-orange text-sm mt-2">{value.name}</p>}
      </div>
    </label>
  );
}
