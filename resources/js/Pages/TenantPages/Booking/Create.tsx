import { Link, useForm, usePage, router } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';  // Make sure to import useState
import axios from 'axios';
import { Plus } from "lucide-react";
import { toWords } from 'number-to-words';

// Your component code here...
interface Project {
  id: string;
  name: string;
}
interface Block {
  id: string;
  name: string;
}
interface Category {
  id: string;
  name: string;
}
interface Plot {
  id: string;
  plot_number: string;
}
interface Props {
  projects: Project[];
  blocks: Block[];
  categories: Category[];
  plots: Plot[];
  plotFeatures: { id: number; name: string; price_increase_percentage: number }[];
}

const Create = () => {
    const page = usePage<Props>();
    const { projects: initialProjects, plotFeatures } = page.props;
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [plots, setPlots] = useState<Plot[]>([]);

    const [cnic, setCnic] = useState('');
    const [customer, setCustomer] = useState<{ id: number; name: string } | null>(null);
    const [selectedFeatures, setSelectedFeatures] = useState<number[]>([]);
    const [plotPrice, setPlotPrice] = useState<number>(0);

    const { data, setData, errors, post, processing, reset } = useForm({
      project_id:'',
      block_id: '',
      plot_id:'',
      cnic: '',
      customer_id: '',
      registry: '',
      booking_date: '',
      discount:'',
      agreed_amount: '',
      payment_type: '',
      remarks: '',
      category: '',
      size: '',
      dimension: '',
      feature_charges:'',
      selected_features:[],
      total_price: '',
      plot_price: '',
      dealer_commission:'',
      sales_person_commission:'',
    });

    const validateCNIC = (value: string) => {
      const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
      return cnicRegex.test(value);
    };

    const formatCNIC = (value: string) => {
      const cleaned = value.replace(/\D/g, '');
      if (cleaned.length <= 5) return cleaned;
      if (cleaned.length <= 12) return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
      return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 12)}-${cleaned.slice(12, 13)}`;
    };

    useEffect(() => {
      const timeout = setTimeout(() => {
        if (cnic.length >= 5) {
          axios.get(route('users.search'), { params: { cnic } })
            .then(response => {
              const fetchedCustomer = response.data.user;
              setCustomer(fetchedCustomer);
              if (fetchedCustomer) {
                setData('customer_id', fetchedCustomer.id.toString());
              } else {
                setData('customer_id', '');
              }
            });
        }
      }, 500);

      return () => clearTimeout(timeout);
    }, [cnic]);

    useEffect(() => {
      const price = parseFloat(data.total_price) || 0;
      const discount = parseFloat(data.discount) || 0;
      const agreed = price - discount;
      setData('agreed_amount', agreed.toFixed(2));
    }, [data.total_price, data.discount]);

    useEffect(() => {
      const featureCharges = selectedFeatures.reduce(
        (sum, f) => sum + (plotPrice * Number(f.price_increase_percentage) / 100),
        0
      );

      setData('feature_charges', featureCharges.toFixed(2));
      setData('selected_features', selectedFeatures.map(f => f.id)); // Update form data

      const total = plotPrice + featureCharges;
      const charges = featureCharges.toFixed(2);
      setData('feature_charges', charges);
      setData('total_price', total.toFixed(2));
    }, [selectedFeatures, plotPrice]);

    const handleFeatureChange = (feature: { id: number, price_increase_percentage: number }, checked: boolean) => {
      const updated = checked
        ? [...selectedFeatures, feature]
        : selectedFeatures.filter(f => f.id !== feature.id);

      setSelectedFeatures(updated);
      setData('selected_features', updated.map(f => f.id));

    };

    const fetchBlocks = async (projectId: string) => {
      const res = await axios.get(`/tenant/projects/${projectId}/blocks`);
      setBlocks(res.data);
      setPlots([]);
      setData(prev => ({
        ...prev,
        project_id: projectId,
        block_id: '',
        plot_id: ''
      }));
    };

    const fetchPlots = async (blockId: string) => {
      const res = await axios.get(`/tenant/blocks/${blockId}/plots`);
      setPlots(res.data);
      setData({ ...data, block_id: blockId, plot_id: '' });
    };

    const fetchPlotDetails = async (plotId: string) => {
      const res = await axios.get(`/tenant/plots/${plotId}/details`);
      const plot = res.data;

      setData({
        ...data,
        plot_id: plotId,
        category: plot.category?.name ?? '',
        size: plot.size?? '',
        unit: plot.unit ?? '',
        dimension: plot.dimension??'',
        registry: plot.registration_no ?? '',
        plot_price: plot.total_price ?? ''
      });

      setPlotPrice(parseFloat(plot.total_price ?? 0));
    };

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      post(route('bookings.store'), {
        onSuccess: () => reset(),
      });
    };



    return (
        <div>
            <div>
                <h1 className="mb-6 text-2xl font-bold">
                    <Link
                        href={route('bookings')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Bookings
                    </Link>
                    <span className="font-medium text-indigo-600"> /</span> Create
                </h1>
            </div>
            <div className="max-w-5xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-6 p-6 lg:grid-cols-3">
                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Plot Information</h2>
                        </div>

                        <FieldGroup label="Project *" name="project_id" error={errors.project_id}>
                          <SelectInput
                            name="project_id"
                            value={data.project_id}
                            onChange={(e) => fetchBlocks(e.target.value)}
                            options={[
                              { value: '', label: 'Select a project' },
                              ...projects.map(p => ({ value: p.id, label: p.name }))
                            ]}
                            required
                          />
                        </FieldGroup>

                        <FieldGroup label="Block *" name="block_id" error={errors.block_id}>
                          <SelectInput
                            name="block_id"
                            value={data.block_id}
                            onChange={(e) => fetchPlots(e.target.value)}
                            options={[
                              { value: '', label: 'Select a block' },
                              ...blocks.map(b => ({ value: b.id, label: b.name }))
                            ]}
                            disabled={!data.project_id} required
                          />
                        </FieldGroup>

                        <FieldGroup label="Plot *" name="plot_id" error={errors.plot_id}>
                          <SelectInput
                            name="plot_id"
                            value={data.plot_id}
                            onChange={(e) => fetchPlotDetails(e.target.value)}
                            options={[
                              { value: '', label: 'Select a plot' },
                              ...plots.map(p => ({ value: p.id, label: p.plot_number }))
                            ]}
                            disabled={!data.block_id} required
                          />
                        </FieldGroup>

                        <FieldGroup label="Category" name="category">
                          <TextInput name="category" value={data.category} disabled className="bg-gray-100 text-gray-700"
                          />
                        </FieldGroup>

                        <FieldGroup label="Size" name="size">
                          <TextInput name="size" value={`${data.size} ${data.unit ?? ''}`} disabled className="bg-gray-100 text-gray-700"/>
                        </FieldGroup>

                        <FieldGroup label="Dimension" name="dimension">
                          <TextInput name="dimension" value={`${data.dimension} ${data.unit ?? ''}`} disabled className="bg-gray-100 text-gray-700"/>
                        </FieldGroup>

                        <FieldGroup label="Registration # *" name="registry">
                          <TextInput name="registry" value={data.registry} disabled className="bg-gray-100 text-gray-700" required/>
                        </FieldGroup>

                        <FieldGroup label="Plot Price *" name="plot_price">
                          <TextInput name="plot_price" value={`Rs ${Number(data.plot_price).toLocaleString()}`} disabled className="bg-gray-100 text-gray-700" required/>
                        </FieldGroup>

                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Customer Information</h2>
                        </div>

                        <FieldGroup label="CNIC *" name="cnic" error={errors.cnic}>
                          <input
                            type="text"
                            name="cnic"
                            value={cnic}
                            onChange={(e) => {
                              const formatted = formatCNIC(e.target.value);
                              setCnic(formatted);
                            }}
                            className="input-class"
                            placeholder="XXXXX-XXXXXXX-X"
                            required
                            maxLength={15}
                          />
                          {cnic && !validateCNIC(cnic) && (
                            <p className="text-red-500 text-sm mt-1">
                              Please enter a valid CNIC number (XXXXX-XXXXXXX-X)
                            </p>
                          )}
                        </FieldGroup>


                        {/* <FieldGroup label="Customer Name *" name="customer_name">
                          <TextInput
                            name="customer_name"
                            value={customer?.name || ''}
                            disabled
                            className="bg-gray-100 text-gray-700"
                            required
                          />
                        </FieldGroup> */}

                        <FieldGroup label="Customer Name *" name="customer_name" error={errors.customer_id}>
                          <div className="flex items-center gap-2">
                            <TextInput
                              name="customer_name"
                              value={customer?.name || ''}
                              disabled
                              className="bg-gray-100 text-gray-700 flex-1"
                              required
                            />

                            <Link
                              href={route('customers.create')}
                              className="text-white bg-[#00648E] hover:bg-[#005377] rounded-full p-2 transition"
                              title="Add New Customer"
                            >
                              <Plus size={18} />
                            </Link>
                          </div>
                        </FieldGroup>


                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Booking Information</h2>
                        </div>

                        <FieldGroup
                            label="Booking Date *"
                            name="booking_date"
                            error={errors.booking_date}
                        >
                            <TextInput
                                name="booking_date"
                                type="date"
                                value={data.booking_date}
                                onChange={e => setData('booking_date', e.target.value)}
                                error={errors.booking_date}
                                required
                            />
                        </FieldGroup>

                        <div className="mb-4">
                          <label className="block font-medium">Select Features</label>
                            {plotFeatures.map(feature => (
                              <label key={feature.id} className="flex items-center space-x-2">
                                  <input
                                      type="checkbox"
                                      onChange={e => handleFeatureChange(feature,e.target.checked)}
                                  />
                                  <span>{feature.name} ({feature.price_increase_percentage}%)</span>
                              </label>
                            ))}
                        </div>

                        {/* <FieldGroup label="Feature Charges" name="feature_charges" error={errors.feature_charges}>
                          <TextInput
                              name="feature_charges"
                              type="number"
                              value={data.feature_charges}
                              disabled className="bg-gray-100 text-gray-700"

                          />
                      </FieldGroup> */}

                      <FieldGroup label="Total Price *" name="total_price" error={errors.total_price}>
                          <TextInput
                              name="total_price"
                              type="string"
                              value={`Rs ${Number(data.total_price).toLocaleString()}`}
                              disabled className="bg-gray-100 text-gray-700"
                          />
                           <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.total_price || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
                      </FieldGroup>

                        <FieldGroup
                            label="Discount"
                            name="discount"
                            error={errors.discount}
                        >
                            <TextInput
                                name="discount"
                                type="number"
                                value={data.discount}
                                onChange={e => setData('discount', e.target.value)}
                                error={errors.discount}
                            />
                            <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.discount || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
                        </FieldGroup>

                        <FieldGroup
                            label="Agreed Amount *"
                            name="agreed_amount"
                            error={errors.agreed_amount}
                        >
                            <TextInput
                                name="agreed_amount"
                                type="string"
                                value={`Rs ${Number(data.agreed_amount).toLocaleString()}`}
                                onChange={e => setData('agreed_amount', e.target.value)}
                                error={errors.agreed_amount}
                                required
                                disabled
                                className="bg-gray-100 text-gray-700"
                            />
                            <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.agreed_amount || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
                        </FieldGroup>

                        <FieldGroup
                            label="Payment Type *"
                            name="payment_type"
                            error={errors.payment_type}
                        >
                            <SelectInput
                                name="payment_type"
                                value={data.payment_type}
                                onChange={e => setData('payment_type', e.target.value)}
                                error={errors.payment_type}
                                required
                                options={[
                                    { value: '', label: 'Select payment type' },
                                    { value: 'full_payment', label: 'Full Payment' },
                                    { value: 'installments', label: 'Installments' }
                                ]}
                            />
                        </FieldGroup>

                        <div className="col-span-3">
                            <FieldGroup
                                label="Remarks"
                                name="remarks"
                                error={errors.remarks}
                            >
                                <textarea
                                    name="remarks"
                                    value={data.remarks}
                                    onChange={e => setData('remarks', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    rows={3}
                                />
                            </FieldGroup>
                        </div>

                        <div className="col-span-3">
                            <h2 className="mb-4 text-lg font-semibold text-gray-800 border-b border-indigo-100 pb-2">Commissions</h2>
                        </div>

                        <FieldGroup
                            label="Dealer Commission"
                            name="dealer_commission"
                            error={errors.dealer_commission}
                        >
                            <TextInput
                                name="dealer_commission"
                                type="number"
                                value={data.dealer_commission}
                                onChange={e => setData('dealer_commission', e.target.value)}
                                error={errors.dealer_commission}
                            />
                        </FieldGroup>

                        <FieldGroup
                            label="Sales Person Commission"
                            name="sales_person_commission"
                            error={errors.sales_person_commission}
                        >
                            <TextInput
                                name="sales_person_commission"
                                type="number"
                                value={data.sales_person_commission}
                                onChange={e => setData('sales_person_commission', e.target.value)}
                                error={errors.sales_person_commission}
                            />
                        </FieldGroup>
                    </div>

                    <div className="flex items-center justify-end px-6 py-4 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-indigo"
                        >
                            Create Booking
                        </LoadingButton>
                    </div>
                </form>
            </div>
        </div>
    );
};

/**
 * Persistent Layout (Inertia.js)
 *
 * [Learn more](https://inertiajs.com/pages#persistent-layouts)
 */
Create.layout = (page: React.ReactNode) => (
    <MainLayout title="Create Booking" children={page} />
);

export default Create;
