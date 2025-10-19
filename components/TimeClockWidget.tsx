import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Clock, LogIn, LogOut } from 'lucide-react';
import { TimeEntry } from './types';
import { toast } from 'sonner@2.0.3';

interface TimeClockWidgetProps {
  userId: string;
}

export function TimeClockWidget({ userId }: TimeClockWidgetProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [todayEntry, setTodayEntry] = useState<TimeEntry | null>(null);
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = () => {
    const entry: TimeEntry = {
      id: Date.now().toString(),
      userId,
      checkIn: new Date().toISOString(),
      date: new Date().toLocaleDateString('es-ES'),
    };
    setTodayEntry(entry);
    setIsCheckedIn(true);
    toast.success('Entrada registrada', {
      description: `Hora: ${new Date().toLocaleTimeString('es-ES')}`,
    });
  };

  const handleCheckOut = () => {
    if (todayEntry) {
      const updatedEntry = {
        ...todayEntry,
        checkOut: new Date().toISOString(),
      };
      setTodayEntry(updatedEntry);
      setIsCheckedIn(false);
      toast.success('Salida registrada', {
        description: `Hora: ${new Date().toLocaleTimeString('es-ES')}`,
      });
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Control de Tiempo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl mb-1">{formatTime(currentTime)}</div>
          <div className="text-sm text-muted-foreground capitalize">
            {formatDate(currentTime)}
          </div>
        </div>

        {todayEntry && (
          <div className="bg-muted rounded-lg p-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Entrada:</span>
              <span>{new Date(todayEntry.checkIn).toLocaleTimeString('es-ES')}</span>
            </div>
            {todayEntry.checkOut && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Salida:</span>
                <span>{new Date(todayEntry.checkOut).toLocaleTimeString('es-ES')}</span>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-2">
          {!isCheckedIn ? (
            <Button
              onClick={handleCheckIn}
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={todayEntry?.checkOut !== undefined}
            >
              <LogIn className="mr-2 h-4 w-4" />
              Fichar Entrada
            </Button>
          ) : (
            <Button
              onClick={handleCheckOut}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Fichar Salida
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
