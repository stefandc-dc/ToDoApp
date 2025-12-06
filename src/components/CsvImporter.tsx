"use client"

import { useState } from "react"
import Papa from "papaparse"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Task } from "@/types/task"
import { Upload } from "lucide-react"

export function CsvImporter() {
    const [isUploading, setIsUploading] = useState(false)

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        setIsUploading(true)
        Papa.parse(file, {
            header: true,
            complete: (results) => {
                console.log("Parsed results:", results.data)
                // Here we would map the data and send to API
                // For now, just log it
                alert(`Parsed ${results.data.length} rows. Check console for details.`)
                setIsUploading(false)
            },
            error: (error) => {
                console.error("Error parsing CSV:", error)
                setIsUploading(false)
            }
        })
    }

    return (
        <div className="flex items-center gap-2">
            <Input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="max-w-[250px]"
                disabled={isUploading}
            />
            <Button disabled={isUploading} variant="secondary">
                <Upload className="mr-2 h-4 w-4" />
                Import CSV
            </Button>
        </div>
    )
}
