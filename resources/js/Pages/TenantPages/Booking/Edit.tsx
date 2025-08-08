import { Link, useForm, usePage } from '@inertiajs/react';
import MainLayout from '@/Layouts/TenantLayout';
import LoadingButton from '@/Components/Button/LoadingButton';
import TextInput from '@/Components/Form/TextInput';
import SelectInput from '@/Components/Form/SelectInput';
import FieldGroup from '@/Components/Form/FieldGroup';
import React, { useState, useEffect } from 'react';  // Make sure to import useState
import axios from 'axios';
import { toWords } from 'number-to-words';
import { CheckboxInput } from '@/Components/Form/CheckboxInput';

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
interface Customer {
    id: number;
    name: string;
}
interface Booking {
    id: number;
    project_id: number;
    block_id: number;
    plot_id: number;
    customer_id: number;
    registry: string;
    total_price: number;
    discount: number;
    agreed_amount: number;
    booking_date: string;
    payment_type: string;
    remarks: string;
    plot: Plot;
    customer: Customer;
    dealer_commission: number;
    sales_person_commission: number;
}

interface Props {
    booking: Booking;
    projects: Project[];
    plotFeatures: { id: number; name: string; price_increase_percentage: number }[];
    selectedFeatureIds: number[];
}

const Edit = () => {
    const { booking, projects: initialProjects, plotFeatures, selectedFeatureIds: selectedFeatureIdsProp } = usePage<Props>().props;
    const [selectedFeatureIds, setSelectedFeatureIds] = useState<number[]>(selectedFeatureIdsProp ?? []);
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [blocks, setBlocks] = useState<Block[]>([]);
    const [plots, setPlots] = useState<Plot[]>([]);
    const [cnic, setCnic] = useState(booking.customer?.details?.cnic_no ?? '');
    const [plotPrice, setPlotPrice] = useState<number>(0);

    const [customer, setCustomer] = useState<{ id: number; name: string } | null>(
      booking.customer ? { id: booking.customer.id, name: booking.customer.name } : null
    );

    const { data, setData, errors, put, processing } = useForm({
        project_id: booking.plot?.block?.project_id?.toString() ?? '',
        block_id: booking.plot?.block_id?.toString(),
        plot_id: booking.plot_id.toString(),
        cnic: booking.customer?.cnic_no ?? '',
        customer_id: booking.customer_id?.toString() ?? '',
        registry: booking.registry,
        dimension: '',
        category: '',
        size: '',
        total_price: booking.total_price.toString(),
        plot_price: booking.plot.total_price,
        discount: booking.discount?.toString() ?? '',
        agreed_amount: booking.agreed_amount.toString(),
        booking_date: booking.created_at,
        payment_type: booking.payment_type,
        remarks: booking.remarks || '',
        dealer_commission:booking.dealer_commission,
        sales_person_commission: booking.sales_person_commission,
        selected_features: selectedFeatureIds,
    });

    useEffect(() => {
      if (booking?.plot?.block_id && booking?.plot?.project_id) {
        setData(prev => ({
          ...prev,
          project_id: booking.plot.project_id.toString(),
          block_id: booking.plot.block_id.toString(),
          plot_id: booking.plot_id.toString(),
        }));

        // Step 1: fetch blocks for the project
        axios.get(`/tenant/projects/${booking.plot.project_id}/blocks`).then(res => {
          setBlocks(res.data);

          // Step 2: fetch plots for the block
          axios.get(`/tenant/blocks/${booking.plot.block_id}/plots`).then(res2 => {
            setPlots(res2.data);

            // Step 3: fetch plot details
            fetchPlotDetails(booking.plot_id.toString());
          });
        });
      }
    }, []);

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

    useEffect(() => {
      const selectedFeatures = plotFeatures.filter(f => selectedFeatureIds.includes(f.id));
      const featureCharges = selectedFeatures.reduce(
        (sum, f) => sum + (plotPrice * Number(f.price_increase_percentage) / 100),
        0
      );

      console.log('Selected Feature IDs:', selectedFeatureIds); // Debug log
      console.log('Feature Charges:', featureCharges); // Debug log

      setData('feature_charges', featureCharges.toFixed(2));
      setData('selected_features', selectedFeatureIds); // send only IDs to backend

      const total = plotPrice + featureCharges;
      setData('total_price', total.toFixed(2));
    }, [selectedFeatureIds, plotPrice, plotFeatures]);

    useEffect(() => {
      setData('selected_features', selectedFeatureIds);
    }, [selectedFeatureIds]);

    const handleFeatureChange = (featureId: number, checked: boolean) => {
      if (checked) {
        setSelectedFeatureIds(prev => [...prev, featureId]);
      } else {
        setSelectedFeatureIds(prev => prev.filter(id => id !== featureId));
      }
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
        dimension: plot.dimension ?? '',
        registry: plot.registration_no ?? '',
        plot_price: plot.total_price?? ''
      });
      setPlotPrice(parseFloat(plot.total_price ?? 0));

    };

    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      // setData('selected_features', selectedFeatureIds); // send only IDs to backend
      console.log('Submitting form with data:', data);
      put(route('bookings.update', booking.id));
    };

    return (
        <div>
            <div>
                <h1 className="mb-6 text-xl font-bold">
                    <Link
                        href={route('bookings')}
                        className="text-[#00648E] hover:text-[#0076A8]"
                    >
                        Bookings
                    </Link>
                    <span className="font-medium text-[#0082BE]"> /</span> Edit
                </h1>
            </div>
            <div className="max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-lg border border-gray-100">
                <form onSubmit={submit}>
                    <div className="grid gap-2 p-6 lg:grid-cols-3">
                        <div className="col-span-3">
                            <h2 className="mb-2 text-sm font-semibold text-gray-800 border-b border-[#0082BE]">Article Information</h2>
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
                            disabled={!data.project_id}
                            required
                          />
                        </FieldGroup>

                        <FieldGroup label="Article *" name="plot_id" error={errors.plot_id}>
                          <SelectInput
                            name="plot_id"
                            value={data.plot_id}
                            onChange={(e) => fetchPlotDetails(e.target.value)}
                            options={[
                              { value: '', label: 'Select an article' },
                              ...plots.map(p => ({ value: p.id, label: p.plot_number }))
                            ]}
                            disabled={!data.block_id}
                            required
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

                        <FieldGroup label="Article Price *" name="plot_price">
                          <TextInput name="plot_price" value={`Rs ${Number(data.plot_price).toLocaleString()}`} disabled className="bg-gray-100 text-gray-700" required/>
                        </FieldGroup>

                        <div className="col-span-3">
                            <h2 className="mb-2 text-sm font-semibold text-gray-800 border-b border-[#0082BE]">Customer Information</h2>
                        </div>

                        <FieldGroup label="CNIC *" name="cnic" error={errors.cnic}>
                          <input
                            type="text"
                            name="cnic"
                            value={cnic}
                            onChange={(e) => setCnic(e.target.value)}
                            className="input-class"
                            placeholder="Enter CNIC"
                            required
                          />
                        </FieldGroup>

                        <FieldGroup label="Customer Name *" name="customer_name">
                          <TextInput
                            name="customer_name"
                            value={customer?.name || ''}
                            disabled
                            className="bg-gray-100 text-gray-700"
                            required
                          />
                        </FieldGroup>

                        <div className="col-span-3">
                            <h2 className="mb-2 text-sm font-semibold text-gray-800 border-b border-[#0082BE]">Booking Information</h2>
                        </div>

                        {/* <FieldGroup
                            label="Registry *"
                            name="registry"
                            error={errors.registry}
                        >
                            <TextInput
                                name="registry"
                                value={data.registry}
                                onChange={e => setData('registry', e.target.value)}
                                error={errors.registry}
                                required
                            />
                        </FieldGroup> */}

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
                                    { value: 'full_payment', label: 'Full Payment' },
                                    { value: 'installments', label: 'Installments' }
                                ]}
                            >
                                <option value="">Select payment type</option>
                                <option value="full_payment">Full Payment</option>
                                <option value="installments">Installments</option>
                            </SelectInput>
                        </FieldGroup>

                         <div className="col-span-3 mb-5 mt-2">
                            <FieldGroup label="Select Features" name="features">
                              <div className="flex">
                                {plotFeatures.map(feature => (
                                  <CheckboxInput
                                    key={feature.id}
                                    name={`features[${feature.id}]`}
                                    label={`${feature.name} (${feature.price_increase_percentage}%)`}
                                    checked={selectedFeatureIds.includes(feature.id)}
                                    onChange={e => handleFeatureChange(feature.id, e.target.checked)}
                                  />
                                ))}
                              </div>
                            </FieldGroup>
                        </div>

                        <FieldGroup
                            label="Total Price *"
                            name="total_price"
                            error={errors.total_price}
                        >
                            <TextInput
                                name="total_price"
                                type="string"
                                value={`Rs ${Number(data.total_price).toLocaleString()}`}
                                onChange={e => setData('total_price', e.target.value)}
                                error={errors.total_price}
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
                                disabled className="bg-gray-100 text-gray-700"

                            />
                            <span className="text-xs text-gray-500 italic">
                              ({toWords(Number(data.agreed_amount || 0)).toUpperCase()} RUPEES ONLY)
                            </span>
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
                                    className="mt-1 block w-full border-gray-300 focus:border-[#0082BE] focus:ring-[#0082BE] rounded-md shadow-sm"
                                    rows={3}
                                />
                            </FieldGroup>
                        </div>

                        <div className="col-span-3">
                            <h2 className="mb-2 text-sm font-semibold text-gray-800 border-b border-[#0082BE]">Commissions</h2>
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

                    <div className="flex items-center justify-end px-6 py-2 bg-gray-50 border-t border-gray-200">
                        <LoadingButton
                            loading={processing}
                            type="submit"
                            className="btn-[#0082BE]"
                        >
                            Update Booking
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
Edit.layout = (page: React.ReactNode) => (
    <MainLayout title="Edit Booking" children={page} />
);

export default Edit;
