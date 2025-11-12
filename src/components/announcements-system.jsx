import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { 
  Bell,
  Plus,
  Edit,
  Trash2,
  Users,
  Calendar,
  Pin,
  Eye,
  Send,
  Archive,
  Filter,
  Search,
  AlertCircle,
  Info,
  CheckCircle,
  Clock
} from 'lucide-react';

interface AnnouncementsSystemProps {
  userRole: 'student' | 'teacher' | 'admin';
  userId: string;
}

export function AnnouncementsSystem({ userRole, userId }: AnnouncementsSystemProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock announcements data
  const announcements = [
    {
      id: 1,
      title: 'Mid-Semester Exams Schedule',
      content: 'The mid-semester examinations will begin from October 5th, 2024. Please check your individual exam schedules and prepare accordingly.',
      author: 'Admin System',
      createdAt: '2024-01-14T10:00:00',
      priority: 'urgent',
      audience: 'all',
      isPinned: true,
      channels: ['in-app', 'email'],
      expiresAt: '2024-02-15T00:00:00',
      views: 234,
      acknowledged: 189
    },
    {
      id: 2,
      title: 'System Maintenance Notice',
      content: 'Scheduled maintenance will occur on Sunday from 12 AM to 3 AM. The platform will be temporarily unavailable during this time.',
      author: 'System Admin',
      createdAt: '2024-01-13T15:30:00',
      priority: 'important',
      audience: 'all',
      isPinned: false,
      channels: ['in-app', 'email', 'sms'],
      expiresAt: '2024-01-20T03:00:00',
      views: 156,
      acknowledged: 98
    },
    {
      id: 3,
      title: 'New AI Course Available',
      content: 'We\'re excited to announce the launch of our new Artificial Intelligence course. Enrollment is now open for all students!',
      author: 'Dr. Sarah Johnson',
      createdAt: '2024-01-12T09:15:00',
      priority: 'normal',
      audience: 'students',
      isPinned: false,
      channels: ['in-app'],
      expiresAt: null,
      views: 89,
      acknowledged: 45
    },
    {
      id: 4,
      title: 'Faculty Meeting - Monthly Review',
      content: 'Monthly faculty meeting scheduled for this Friday at 2 PM in Conference Room A. Please review the agenda sent via email.',
      author: 'Dean Office',
      createdAt: '2024-01-11T11:20:00',
      priority: 'normal',
      audience: 'teachers',
      isPinned: false,
      channels: ['in-app', 'email'],
      expiresAt: '2024-01-19T14:00:00',
      views: 23,
      acknowledged: 18
    }
  ];

  const filteredAnnouncements = announcements.filter(announcement =>
    announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    announcement.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'important': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return AlertCircle;
      case 'important': return Info;
      default: return CheckCircle;
    }
  };

  const CreateAnnouncementDialog = () => (
    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Announcement</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="Enter announcement title..." />
          </div>
          
          <div>
            <Label htmlFor="content">Message Content</Label>
            <Textarea 
              id="content" 
              placeholder="Enter your announcement message..."
              rows={6}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="priority">Priority Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="important">Important</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="audience">Audience</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select audience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="students">Students Only</SelectItem>
                  <SelectItem value="teachers">Teachers Only</SelectItem>
                  <SelectItem value="course">Specific Course</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <Label>Notification Channels</Label>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center space-x-2">
                <Switch id="in-app" />
                <Label htmlFor="in-app">In-App</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="email" />
                <Label htmlFor="email">Email</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="sms" />
                <Label htmlFor="sms">SMS</Label>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="schedule">Schedule</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Send immediately" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Send Immediately</SelectItem>
                  <SelectItem value="scheduled">Schedule for Later</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="expiry">Expiration Date</Label>
              <Input id="expiry" type="datetime-local" />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch id="pin" />
            <Label htmlFor="pin">Pin to top of dashboard</Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch id="acknowledgment" />
            <Label htmlFor="acknowledgment">Require acknowledgment</Label>
          </div>
          
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button>
              <Send className="h-4 w-4 mr-2" />
              Send Announcement
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );

  const AnnouncementCard = ({ announcement }: any) => {
    const PriorityIcon = getPriorityIcon(announcement.priority);
    
    return (
      <Card className={`relative ${announcement.isPinned ? 'border-blue-200 bg-blue-50' : ''}`}>
        {announcement.isPinned && (
          <div className="absolute top-2 right-2">
            <Pin className="h-4 w-4 text-blue-500" />
          </div>
        )}
        
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={getPriorityColor(announcement.priority)}>
                  <PriorityIcon className="h-3 w-3 mr-1" />
                  {announcement.priority}
                </Badge>
                <Badge variant="outline">{announcement.audience}</Badge>
              </div>
              <CardTitle className="text-lg">{announcement.title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                By {announcement.author} • {new Date(announcement.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <p className="text-sm mb-4">{announcement.content}</p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{announcement.views} views</span>
              </div>
              {announcement.acknowledged > 0 && (
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  <span>{announcement.acknowledged} acknowledged</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                {announcement.channels.includes('in-app') && <Bell className="h-3 w-3" />}
                {announcement.channels.includes('email') && <span>📧</span>}
                {announcement.channels.includes('sms') && <span>📱</span>}
              </div>
            </div>
            
            {announcement.expiresAt && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>Expires: {new Date(announcement.expiresAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
          
          {userRole === 'admin' && (
            <div className="flex gap-2 mt-4 pt-4 border-t">
              <Button size="sm" variant="outline">
                <Edit className="h-3 w-3 mr-1" />
                Edit
              </Button>
              <Button size="sm" variant="outline">
                <Archive className="h-3 w-3 mr-1" />
                Archive
              </Button>
              <Button size="sm" variant="outline">
                <Trash2 className="h-3 w-3 mr-1" />
                Delete
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  const AnnouncementAnalytics = () => (
    <Card>
      <CardHeader>
        <CardTitle>Announcement Analytics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{announcements.length}</div>
            <p className="text-sm text-muted-foreground">Total Announcements</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {Math.round(announcements.reduce((sum, a) => sum + a.views, 0) / announcements.length)}
            </div>
            <p className="text-sm text-muted-foreground">Avg Views</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round((announcements.reduce((sum, a) => sum + a.acknowledged, 0) / announcements.reduce((sum, a) => sum + a.views, 0)) * 100)}%
            </div>
            <p className="text-sm text-muted-foreground">Acknowledgment Rate</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {announcements.filter(a => a.priority === 'urgent').length}
            </div>
            <p className="text-sm text-muted-foreground">Urgent Announcements</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Announcements</h2>
          <p className="text-muted-foreground">
            {userRole === 'admin' 
              ? 'Create and manage platform-wide announcements'
              : 'Stay updated with important announcements and notices'
            }
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search announcements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-10"
            />
          </div>
          
          {userRole === 'admin' && (
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Announcement
            </Button>
          )}
        </div>
      </div>

      {userRole === 'admin' && (
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All Announcements</TabsTrigger>
            <TabsTrigger value="drafts">Drafts</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredAnnouncements.map((announcement) => (
              <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
          </TabsContent>

          <TabsContent value="drafts" className="space-y-4">
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Draft Announcements</h3>
              <p className="text-muted-foreground mb-4">Create your first announcement draft</p>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Draft
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="scheduled" className="space-y-4">
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Scheduled Announcements</h3>
              <p className="text-muted-foreground mb-4">Schedule announcements for future delivery</p>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Announcement
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <AnnouncementAnalytics />
            
            <Card>
              <CardHeader>
                <CardTitle>Recent Announcement Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {announcements.slice(0, 3).map((announcement) => (
                    <div key={announcement.id} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <p className="font-medium text-sm">{announcement.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(announcement.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span>{announcement.views} views</span>
                        <span>{announcement.acknowledged} acks</span>
                        <Badge className={getPriorityColor(announcement.priority)}>
                          {announcement.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {userRole !== 'admin' && (
        <div className="space-y-4">
          {/* Pinned announcements first */}
          {filteredAnnouncements.filter(a => a.isPinned).map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
          
          {/* Regular announcements */}
          {filteredAnnouncements.filter(a => !a.isPinned).map((announcement) => (
            <AnnouncementCard key={announcement.id} announcement={announcement} />
          ))}
          
          {filteredAnnouncements.length === 0 && (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Announcements Found</h3>
              <p className="text-muted-foreground">Check back later for new announcements</p>
            </div>
          )}
        </div>
      )}

      <CreateAnnouncementDialog />
    </div>
  );
}