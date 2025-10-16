import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://api-staging.firstwishbakery.com/api/v1/assessment-resource',
});

export interface ApiResponse<T> {
  data: T;
}

export interface Customer {
  uuid: string;
  name: string;
  phone_number: string;
}

export interface Order {
  order_uuid: string;
  short_code: string;
  status: string;
  created_at: string;
}

export interface Package {
  package_uuid: string;
  package_name: string;
  delivery_date: string;
}

export interface OrderDetail extends Order {
    packages: Package[];
}

export const getCustomer = (uuid: string) => 
  apiClient.get<ApiResponse<Customer>>(`/customer/${uuid}`);

export const getOrdersByCustomer = (customerUuid: string) => 
  apiClient.get<ApiResponse<{ items: Order[] }>>(`/customer/${customerUuid}/orders`);

export const getOrderDetail = (orderUuid: string) => 
  apiClient.get<ApiResponse<OrderDetail>>(`/order/${orderUuid}`);

export const getPackages = () => 
  apiClient.get<ApiResponse<Package[]>>('/packages');

export const updateOrderPackage = (orderUuid: string, body: { current_package_uuid: string; new_package_uuid: string }) => 
  apiClient.post(`/order/${orderUuid}/update-package`, body);