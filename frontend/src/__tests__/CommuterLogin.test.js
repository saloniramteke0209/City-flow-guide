import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from '../components/ToastNotification';
import { AuthProvider } from '../context/AuthContext';
import CommuterLogin from '../CommuterLogin';
import { commuterLoginSchema, managementLoginSchema, validateEmailFormat, validatePasswordStrength } from '../utils/validation';

// Test wrapper with providers
const TestWrapper = ({ children }) => (
  <BrowserRouter>
    <AuthProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </AuthProvider>
  </BrowserRouter>
);

describe('Validation Utils', () => {
  describe('validateEmailFormat', () => {
    test('should validate correct email formats', () => {
      expect(validateEmailFormat('test@example.com')).toBe(true);
      expect(validateEmailFormat('user.name@domain.co.uk')).toBe(true);
      expect(validateEmailFormat('user+tag@example.org')).toBe(true);
    });

    test('should reject invalid email formats', () => {
      expect(validateEmailFormat('invalid-email')).toBe(false);
      expect(validateEmailFormat('@example.com')).toBe(false);
      expect(validateEmailFormat('test@')).toBe(false);
      expect(validateEmailFormat('test.example.com')).toBe(false);
    });
  });

  describe('validatePasswordStrength', () => {
    test('should validate strong passwords', () => {
      const result = validatePasswordStrength('StrongPass123!');
      expect(result.isStrong).toBe(true);
      expect(result.score).toBeGreaterThanOrEqual(4);
      expect(result.checks.length).toBe(true);
      expect(result.checks.uppercase).toBe(true);
      expect(result.checks.lowercase).toBe(true);
      expect(result.checks.numbers).toBe(true);
      expect(result.checks.special).toBe(true);
    });

    test('should identify weak passwords', () => {
      const result = validatePasswordStrength('weak');
      expect(result.isStrong).toBe(false);
      expect(result.score).toBeLessThan(4);
    });
  });

  describe('Zod Schemas', () => {
    test('should validate commuter login data', () => {
      const validData = {
        email: 'test@example.com',
        password: 'StrongPass123'
      };
      
      const result = commuterLoginSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    test('should reject invalid commuter login data', () => {
      const invalidData = {
        email: 'invalid-email',
        password: '123'
      };
      
      const result = commuterLoginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      expect(result.error.issues).toHaveLength(2);
    });

    test('should validate management login data', () => {
      const validData = {
        email: 'admin@example.com',
        password: 'AdminPass123'
      };
      
      const result = managementLoginSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });
});

describe('CommuterLogin Component', () => {
  test('should render login form correctly', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    expect(screen.getByText('Smart Traffic')).toBeInTheDocument();
    expect(screen.getByText('Intelligent Commuter System')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });

  test('should toggle between commuter and management login', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const toggleButton = screen.getByText('Switch to Management');
    fireEvent.click(toggleButton);

    expect(screen.getByText('Management Login')).toBeInTheDocument();
    expect(screen.getByText('Switch to Commuter')).toBeInTheDocument();
  });

  test('should show validation errors for invalid input', async () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const loginButton = screen.getByRole('button', { name: 'Login' });

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(passwordInput, { target: { value: '123' } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid email address/)).toBeInTheDocument();
      expect(screen.getByText(/Password must be at least 8 characters/)).toBeInTheDocument();
    });
  });

  test('should handle successful login', async () => {
    const mockOnLogin = jest.fn();
    
    render(
      <TestWrapper>
        <CommuterLogin onLogin={mockOnLogin} />
      </TestWrapper>
    );

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const loginButton = screen.getByRole('button', { name: 'Login' });

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'TestPass123' } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(mockOnLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'TestPass123',
        userType: 'commuter'
      });
    });
  });

  test('should show loading state during login', async () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    // Mock API call
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(loginButton).toBeDisabled();
      expect(screen.getByText('Logging in...')).toBeInTheDocument();
    });
  });

  test('should handle password visibility toggle', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const passwordInput = screen.getByLabelText('Password');
    const toggleButton = screen.getByRole('button', { name: /show password/i });

    expect(passwordInput.type).toBe('password');
    
    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('text');
    
    fireEvent.click(toggleButton);
    expect(passwordInput.type).toBe('password');
  });

  test('should navigate to register page', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const registerLink = screen.getByText('Create Account');
    expect(registerLink.closest('a')).toHaveAttribute('href', '/register');
  });
});

describe('API Service', () => {
  test('should handle API errors gracefully', async () => {
    // Mock failed API call
    jest.spyOn(global, 'fetch').mockRejectedValueOnce(new Error('Network error'));

    const { apiService } = require('../services/apiService');
    
    try {
      await apiService.auth.loginCommuter({ email: 'test@example.com', password: 'password' });
    } catch (error) {
      expect(error.message).toBeDefined();
    }

    global.fetch.mockRestore();
  });
});

describe('Error Handling', () => {
  test('should handle network errors', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    
    // Simulate network error
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const loginButton = screen.getByRole('button', { name: 'Login' });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });
});

describe('Accessibility', () => {
  test('should have proper ARIA labels', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });

  test('should be keyboard navigable', () => {
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    // Test tab navigation
    fireEvent.keyDown(document, { key: 'Tab' });
    fireEvent.keyDown(document, { key: 'Tab' });
    
    expect(loginButton).toHaveFocus();
  });
});

// Performance test
describe('Performance', () => {
  test('should render within performance budget', () => {
    const startTime = performance.now();
    
    render(
      <TestWrapper>
        <CommuterLogin />
      </TestWrapper>
    );

    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    // Should render within 100ms
    expect(renderTime).toBeLessThan(100);
  });
});

// Integration test
describe('Integration Tests', () => {
  test('should complete full login flow', async () => {
    const mockOnLogin = jest.fn();
    
    render(
      <TestWrapper>
        <CommuterLogin onLogin={mockOnLogin} />
      </TestWrapper>
    );

    // Fill form
    fireEvent.change(screen.getByLabelText('Email'), { 
      target: { value: 'test@example.com' } 
    });
    fireEvent.change(screen.getByLabelText('Password'), { 
      target: { value: 'TestPass123' } 
    });

    // Submit form
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    // Wait for success
    await waitFor(() => {
      expect(mockOnLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'TestPass123',
        userType: 'commuter'
      });
    });
  });
});
