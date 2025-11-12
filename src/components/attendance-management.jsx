import React, { useState } from 'react';
import { TeacherAttendance } from './teacher-attendance';
import { StudentAttendance } from './student-attendance';
import { AdminAttendance } from './admin-attendance';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Users, GraduationCap, Shield } from 'lucide-react';

interface AttendanceManagementProps {
  userRole?: 'student' | 'teacher' | 'admin';
}

export function AttendanceManagement({ userRole = 'admin' }: AttendanceManagementProps) {
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | 'admin'>(userRole);

  // If a specific role is provided, show only that interface
  if (userRole !== 'admin' && selectedRole !== userRole) {
    setSelectedRole(userRole);
  }

  // For demo purposes, allow switching between roles
  const renderRoleSelector = () => (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">Demo: Select Role</p>
          <div className="flex gap-2">
            <Button
              variant={selectedRole === 'student' ? 'default' : 'outline'}
              onClick={() => setSelectedRole('student')}
              size="sm"
            >
              <GraduationCap className="h-4 w-4 mr-2" />
              Student View
            </Button>
            <Button
              variant={selectedRole === 'teacher' ? 'default' : 'outline'}
              onClick={() => setSelectedRole('teacher')}
              size="sm"
            >
              <Users className="h-4 w-4 mr-2" />
              Teacher View
            </Button>
            <Button
              variant={selectedRole === 'admin' ? 'default' : 'outline'}
              onClick={() => setSelectedRole('admin')}
              size="sm"
            >
              <Shield className="h-4 w-4 mr-2" />
              Admin View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Role selector for demo purposes */}
      {renderRoleSelector()}

      {/* Render appropriate interface based on role */}
      {selectedRole === 'student' && <StudentAttendance />}
      {selectedRole === 'teacher' && <TeacherAttendance />}
      {selectedRole === 'admin' && <AdminAttendance />}
    </div>
  );
}
