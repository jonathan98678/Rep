import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ICalSyncSettings } from "@/components/ical-sync-settings"

export default function AdminSettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold text-charcoal mb-2">
          Settings
        </h1>
        <p className="text-charcoal-200">Manage site settings and integrations</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>iCal Sync</CardTitle>
          </CardHeader>
          <CardContent>
            <ICalSyncSettings />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-charcoal-200 mb-4">
              Manage seasonal pricing and minimum stay rules.
            </p>
            <Button variant="outline">Manage Pricing</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Blackout Dates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-charcoal-200 mb-4">
              Block specific dates from bookings.
            </p>
            <Button variant="outline">Manage Blackouts</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


