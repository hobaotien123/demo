import { Layout, Model, TabNode, IJsonModel } from 'flexlayout-react';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';

// Define the layout model
const json: IJsonModel = {
  global: {
    tabEnableClose: false,
    tabSetMinWidth: 100,
    tabSetMinHeight: 100
  },
  borders: [],
  layout: {
    type: "row",
    weight: 100,
    children: [
      {
        type: "tabset",
        weight: 50,
        children: [
          {
            type: "tab",
            name: "Dashboard",
            component: "dashboard"
          },
          {
            type: "tab",
            name: "Analytics",
            component: "analytics"
          }
        ]
      },
      {
        type: "tabset",
        weight: 50,
        children: [
          {
            type: "tab",
            name: "Settings",
            component: "settings"
          },
          {
            type: "tab",
            name: "Profile",
            component: "profile"
          }
        ]
      }
    ]
  }
};

const model = Model.fromJson(json);

// Component factory function
function factory(node: TabNode) {
  const component = node.getComponent();
  
  switch (component) {
    case "dashboard":
      return (
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-red-500 text-3xl font-bold tracking-tight">Dashboard</h2>
            <p className="text-muted-foreground">Welcome to your dashboard overview.</p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+2350</div>
                <p className="text-xs text-muted-foreground">
                  +180.1% from last month
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="flex gap-4">
            <Button>View Details</Button>
            <Button variant="outline">Export Data</Button>
          </div>
        </div>
      );
      
    case "analytics":
      return (
        <div style={{ padding: '20px' }}>
          <h2>📈 Analytics</h2>
          <p>Analytics and reporting tools are displayed here.</p>
          <div style={{ marginTop: '20px' }}>
            <h4>Key Metrics:</h4>
            <ul>
              <li>Page Views: 45,234</li>
              <li>Unique Visitors: 12,456</li>
              <li>Bounce Rate: 32%</li>
              <li>Conversion Rate: 3.2%</li>
            </ul>
          </div>
        </div>
      );
      
    case "settings":
      return (
        <div style={{ padding: '20px' }}>
          <h2>⚙️ Settings</h2>
          <p>Configure your application settings here.</p>
          <div style={{ marginTop: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
              Enable notifications
            </label>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              <input type="checkbox" style={{ marginRight: '8px' }} />
              Dark mode
            </label>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              <input type="checkbox" defaultChecked style={{ marginRight: '8px' }} />
              Auto-save
            </label>
          </div>
        </div>
      );
      
    case "profile":
      return (
        <div style={{ padding: '20px' }}>
          <h2>👤 Profile</h2>
          <p>Manage your user profile information.</p>
          <div style={{ marginTop: '20px' }}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Name:</label>
              <input type="text" defaultValue="John Doe" style={{ 
                width: '100%', 
                padding: '8px', 
                border: '1px solid #ccc',
                borderRadius: '4px'
              }} />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
              <input type="email" defaultValue="john.doe@example.com" style={{ 
                width: '100%', 
                padding: '8px', 
                border: '1px solid #ccc',
                borderRadius: '4px'
              }} />
            </div>
            <button style={{
              background: '#1976d2',
              color: 'white',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Save Profile
            </button>
          </div>
        </div>
      );
      
    default:
      return <div>Unknown component</div>;
  }
}

export function FlexLayoutDemo() {
  return (
    <div className="h-screen w-full p-6">
      <div className="mb-6">
        <h3 className="text-3xl font-bold tracking-tight">FlexLayout React Demo with Shadcn/UI</h3>
        <p className="text-muted-foreground">Demonstrating FlexLayout integration with Tailwind CSS and Shadcn/UI components</p>
      </div>
      <div className="h-[calc(100vh-200px)] border border-border rounded-lg shadow-sm bg-card">
        <Layout
          model={model}
          factory={factory}
        />
      </div>
    </div>
  );
}
