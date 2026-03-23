import { Room } from 'src/rooms/entities/room.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';

export enum BookingStatus {
  PENDING = 'pending',       // Đang chờ host xác nhận
  CONFIRMED = 'confirmed',   // Host đã xác nhận
  CHECKED_IN = 'checked_in', // Guest đã check in
  CHECKED_OUT = 'checked_out', // Guest đã check out
  CANCELLED = 'cancelled',   // Đã hủy
  REJECTED = 'rejected',     // Host từ chối
  EXPIRED = 'expired',       // Hết hạn (host không phản hồi)
}

export enum CancellationPolicy {
  FLEXIBLE = 'flexible',     // Hoàn tiền 100% nếu hủy trước 24h
  MODERATE = 'moderate',     // Hoàn tiền 50% nếu hủy trước 5 ngày
  STRICT = 'strict',         // Hoàn tiền 50% nếu hủy trước 7 ngày
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PARTIALLY_REFUNDED = 'partially_refunded',
  FULLY_REFUNDED = 'fully_refunded',
  FAILED = 'failed',
}

@Entity('bookings')
@Index(['guestId'])
@Index(['roomId'])
@Index(['status'])
@Index(['checkInDate', 'checkOutDate'])
@Check('"checkOutDate" > "checkInDate"')
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 20 })
  bookingCode: string; // e.g., BK-20240101-001

  @Column({ nullable: true })
  guestId: string;

  // @ManyToOne(() => User, (user) => user.bookings, { onDelete: 'SET NULL' })
  // @JoinColumn({ name: 'guestId' })
  // guest: User;

  // @Column({ nullable: true })
  // roomId: string;

  // @ManyToOne(() => Room, (room) => room.bookings, { onDelete: 'SET NULL' })
  // @JoinColumn({ name: 'roomId' })
  // room: Room;

  // Dates
  @Column({ type: 'date' })
  checkInDate: Date;

  @Column({ type: 'date' })
  checkOutDate: Date;

  @Column()
  totalNights: number;

  // Guests
  @Column({ default: 1 })
  numGuests: number;

  @Column({ default: 0 })
  numAdults: number;

  @Column({ default: 0 })
  numChildren: number;

  @Column({ default: 0 })
  numInfants: number;

  // Pricing snapshot (giữ giá tại thời điểm đặt)
  @Column({ type: 'decimal', precision: 12, scale: 2 })
  pricePerNight: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  cleaningFee: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  serviceFee: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  taxAmount: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  totalAmount: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  refundAmount: number;

  // Status
  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.PENDING })
  status: BookingStatus;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
  paymentStatus: PaymentStatus;

  @Column({ type: 'enum', enum: CancellationPolicy, default: CancellationPolicy.MODERATE })
  cancellationPolicy: CancellationPolicy;

  // Timestamps for status transitions
  @Column({ nullable: true })
  confirmedAt: Date;

  @Column({ nullable: true })
  cancelledAt: Date;

  @Column({ nullable: true })
  checkedInAt: Date;

  @Column({ nullable: true })
  checkedOutAt: Date;

  // Extra info
  @Column({ type: 'text', nullable: true })
  guestNote: string;

  @Column({ type: 'text', nullable: true })
  hostNote: string;

  @Column({ type: 'text', nullable: true })
  cancellationReason: string;

  @Column({ nullable: true })
  cancelledBy: string; // 'guest' | 'host' | 'admin'

  // Payment
  @Column({ nullable: true })
  paymentIntentId: string;

  @Column({ nullable: true })
  paidAt: Date;

  @Column({ default: false })
  hasReview: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}